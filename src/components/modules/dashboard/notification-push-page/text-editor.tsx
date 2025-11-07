import { useEffect, useState } from "react";
import { Mark, mergeAttributes } from "@tiptap/core";
import Color from "@tiptap/extension-color";
import Image from "@tiptap/extension-image";
import { TextAlign } from "@tiptap/extension-text-align";
// import Document from "@tiptap/extension-document";
// import Heading from "@tiptap/extension-heading";
// import Italic from "@tiptap/extension-italic";
// import Paragraph from "@tiptap/extension-paragraph";
// import Text from "@tiptap/extension-text";
import { TextStyle } from "@tiptap/extension-text-style";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { AlignCenter, AlignJustify, AlignLeft, AlignRight } from "lucide-react";

import AppIcon from "@/components/app/app-icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

import { cn } from "@/lib/utils";

import "./tiptap-text-editor.css";

const FontSize = Mark.create({
  name: "fontSize",
  addAttributes() {
    return {
      size: {
        default: "16px",
        parseHTML: (element: HTMLElement) => element.style.fontSize,
        renderHTML: (attributes: { size?: string }) => {
          if (!attributes.size) return {};
          return { style: `font-size: ${attributes.size}` };
        },
      },
    };
  },
  parseHTML() {
    return [{ style: "font-size" }];
  },
  renderHTML({ HTMLAttributes }: { HTMLAttributes: Record<string, any> }) {
    return ["span", mergeAttributes(HTMLAttributes), 0];
  },
  addCommands() {
    return {
      setFontSize:
        (size: string) =>
        ({ chain }: { chain: () => any }) =>
          chain().setMark(this.name, { size }).run(),
      unsetFontSize:
        () =>
        ({ chain }: { chain: () => any }) =>
          chain().unsetMark(this.name).run(),
    };
  },
});

const TextEditor = () => {
  const [headingLevel, setHeadingLevel] = useState<string>("0");
  const [fontSize, setFontSize] = useState("16");
  const [textAlign, setTextAlign] = useState<string>("left");
  const [isBoldActive, setIsBoldActive] = useState(false);
  const [isItalicActive, setIsItalicActive] = useState(false);
  const [isUnderlineActive, setIsUnderlineActive] = useState(false);
  const [isBulletListActive, setIsBulletListActive] = useState(false);
  const [isOrderedListActive, setIsOrderedListActive] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      TextStyle,
      Color,
      FontSize,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Image,
    ],
    content: "",
  });

  useEffect(() => {
    if (!editor) return;

    const updateActive = () => {
      setIsBoldActive(editor.isActive("bold"));
      setIsItalicActive(editor.isActive("italic"));
      setIsUnderlineActive(editor.isActive("underline"));
      setIsBulletListActive(editor.isActive("bulletList"));
      setIsOrderedListActive(editor.isActive("orderedList"));
    };

    editor.on("selectionUpdate", updateActive);
    editor.on("transaction", updateActive);

    return () => {
      editor.off("selectionUpdate", updateActive);
      editor.off("transaction", updateActive);
    };
  }, [editor]);

  useEffect(() => {
    if (!editor) return;

    const updateActive = () => {
      setIsBoldActive(editor.isActive("bold"));
      setIsItalicActive(editor.isActive("italic"));
      setIsUnderlineActive(editor.isActive("underline"));
    };

    editor.on("selectionUpdate", updateActive);
    editor.on("transaction", updateActive);

    return () => {
      editor.off("selectionUpdate", updateActive);
      editor.off("transaction", updateActive);
    };
  }, [editor]);

  // Sync heading and font-size dropdowns with editor selection
  useEffect(() => {
    if (!editor) return;

    const updateHeading = () => {
      if (editor.isActive("heading", { level: 1 })) setHeadingLevel("1");
      else if (editor.isActive("heading", { level: 2 })) setHeadingLevel("2");
      else if (editor.isActive("heading", { level: 3 })) setHeadingLevel("3");
      else setHeadingLevel("0");
    };

    const updateFontSize = () => {
      if (editor.isActive("fontSize")) {
        const fontSizeAttr = editor.getAttributes("fontSize").size;
        if (fontSizeAttr) {
          // Extract number from "16px" format
          const size = fontSizeAttr.replace("px", "");
          if (size && ["12", "14", "16", "18", "20", "24"].includes(size)) {
            setFontSize(size);
            return;
          }
        }
      }
      // If no fontSize mark is active or not in our list, default to 16
      setFontSize("16");
    };

    const updateTextAlign = () => {
      const { $from } = editor.state.selection;
      const node = $from.parent;
      const align = node.attrs.textAlign || node.attrs.align;

      if (align && ["left", "center", "right", "justify"].includes(align)) {
        setTextAlign(align);
      } else {
        // Default to left if no alignment is set
        setTextAlign("left");
      }
    };

    const updateAll = () => {
      updateHeading();
      updateFontSize();
      updateTextAlign();
    };

    // Update immediately when editor is ready
    updateAll();

    editor.on("selectionUpdate", updateAll);
    return () => {
      editor.off("selectionUpdate", updateAll);
    };
  }, [editor]);

  if (!editor) {
    return null;
  }

  const handleHeadingChange = (value: string) => {
    setHeadingLevel(value);
    const level = Number(value);
    if (level === 0) {
      editor.chain().focus().setParagraph().run();
    } else {
      editor
        .chain()
        .focus()
        .setHeading({ level: level as 1 | 2 | 3 })
        .run();
    }
  };

  const handleFontSizeChange = (value: string) => {
    setFontSize(value);
    editor.chain().focus().setFontSize(`${value}px`).run();
  };

  const handleTextAlignChange = (value: string) => {
    setTextAlign(value);
    editor
      .chain()
      .focus()
      .setTextAlign(value as "left" | "center" | "right" | "justify")
      .run();
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      editor.chain().focus().setImage({ src: base64 }).run();
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <div className="card-border-2 card-border-5 my-2 flex items-center justify-between rounded-[18px] px-[6px] py-2">
        <div className="flex items-center gap-[2px]">
          {/* Heading */}
          <Select value={headingLevel} onValueChange={handleHeadingChange}>
            <SelectTrigger className="card-border-2 filter-blur h-[28px] w-[113px] rounded-xl border-none">
              <SelectValue placeholder="Select heading" />
            </SelectTrigger>
            <SelectContent className="card-border-2 filter-blur text-xs font-medium text-white">
              <SelectItem value="0">Paragraph</SelectItem>
              <SelectItem value="1">H1</SelectItem>
              <SelectItem value="2">H2</SelectItem>
              <SelectItem value="3">H3</SelectItem>
            </SelectContent>
          </Select>
          {/* Font size */}
          <Select value={fontSize} onValueChange={handleFontSizeChange}>
            <SelectTrigger className="card-border-2 filter-blur h-[28px] w-[60px] rounded-xl border-none px-2 py-[6px]">
              <SelectValue placeholder="Size" />
            </SelectTrigger>

            <SelectContent className="card-border-2 filter-blur text-xs font-medium text-white">
              {[12, 14, 16, 18, 20, 24].map((s) => (
                <SelectItem
                  className="text-xs font-medium text-white"
                  key={s}
                  value={s.toString()}
                >
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {/* Bold, Italic, Underline */}
          <div className="card-border-2 filter-blur flex items-center gap-2 rounded-xl px-2 py-2">
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleBold().run()}
              className={cn(
                "transition-colors",
                isBoldActive ? "text-electricPurple" : "text-white",
              )}
            >
              <AppIcon src="/assets/bold-icon.svg#id" width={12} height={12} />
            </button>

            <button
              type="button"
              onClick={() => editor.chain().focus().toggleItalic().run()}
              className={cn(
                "transition-colors",
                isItalicActive ? "text-electricPurple" : "text-white",
              )}
            >
              <AppIcon
                src="/assets/italic-icon.svg#id"
                width={12}
                height={12}
              />
            </button>

            <button
              type="button"
              onClick={() => editor.chain().focus().toggleUnderline().run()}
              className={cn(
                "transition-colors",
                isUnderlineActive ? "text-electricPurple" : "text-white",
              )}
            >
              <AppIcon
                src="/assets/underline-icon.svg#id"
                width={12}
                height={12}
              />
            </button>
          </div>
          {/* Text color */}
          <div className="card-border-2 filter-blur flex items-center gap-2 rounded-xl px-2 py-[6px]">
            <input
              type="color"
              onChange={(e) =>
                editor.chain().focus().setColor(e.target.value).run()
              }
              className="custom-color-input h-6 w-6 cursor-pointer rounded border-none bg-transparent"
            />
          </div>
          {/* Text alignment */}
          <Select value={textAlign} onValueChange={handleTextAlignChange}>
            <SelectTrigger className="card-border-2 filter-blur h-[28px] w-[60px] rounded-xl border-none p-2">
              <SelectValue placeholder="Align" />
            </SelectTrigger>
            <SelectContent className="card-border-2 filter-blur text-xs font-medium text-white">
              <SelectItem value="left">
                <div className="flex items-center gap-2">
                  <AlignLeft size={16} />
                </div>
              </SelectItem>
              <SelectItem value="center">
                <div className="flex items-center gap-2">
                  <AlignCenter size={16} />
                </div>
              </SelectItem>
              <SelectItem value="right">
                <div className="flex items-center gap-2">
                  <AlignRight size={16} />
                </div>
              </SelectItem>
              <SelectItem value="justify">
                <div className="flex items-center gap-2">
                  <AlignJustify size={16} />
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
          {/* Lists */}
          <div className="card-border-2 filter-blur flex items-center gap-2 rounded-xl px-2 py-2">
            {/* Bullet List */}
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              className={cn(
                "transition-colors",
                isBulletListActive ? "text-electricPurple" : "text-white",
              )}
            >
              <AppIcon
                src="/assets/bullet-list-icon.svg#id"
                width={12}
                height={12}
              />
            </button>

            {/* Ordered List */}
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              className={cn(
                "transition-colors",
                isOrderedListActive ? "text-electricPurple" : "text-white",
              )}
            >
              <AppIcon
                src="/assets/order-list-icon.svg#id"
                width={12}
                height={12}
              />
            </button>
          </div>
        </div>
        {/* Link, Image, Code */}
        <div className="flex items-center gap-[2px]">
          {/* Link */}
          <div className="card-border-2 filter-blur flex items-center gap-2 rounded-xl px-2 py-2">
            <button
              type="button"
              onClick={() => {
                const url = window.prompt("URL");
                if (url) {
                  editor
                    .chain()
                    .focus()
                    .extendMarkRange("link")
                    .setLink({ href: url })
                    .run();
                }
              }}
              className={editor.isActive("link") ? "active" : ""}
            >
              <AppIcon src="/assets/link-icon.svg" width={12} height={12} />
            </button>
          </div>
          {/* Image upload */}
          <label className="card-border-2 filter-blur flex cursor-pointer items-center gap-2 rounded-xl px-2 py-2">
            <AppIcon src="/assets/picture-icon.svg" width={12} height={12} />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
          {/* Code */}
          <div className="card-border-2 filter-blur flex items-center gap-2 rounded-xl px-2 py-2">
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleCodeBlock().run()}
              className={editor.isActive("codeBlock") ? "is-active" : ""}
            >
              <AppIcon src="/assets/code-icon.svg" width={12} height={12} />
            </button>
          </div>
        </div>
      </div>

      <div className="card-border-2 card-border-5 mt-3 rounded-[18px] border p-4">
        <EditorContent editor={editor} />
        <div className="mt-3 flex items-center justify-between">
          <h4 className="text-base font-semibold">Mode popup</h4>
          <Switch
            className="h-4 w-[28px]"
            // checked={isEditorActive}
            // onCheckedChange={(val) => setIsEditorActive(val)}
          />
        </div>
      </div>
    </>
  );
};

export default TextEditor;
