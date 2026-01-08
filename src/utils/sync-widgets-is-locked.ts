/**
 * Synchronizes isLocked field from template widgets to glowave widgets
 * based on icon._id and position order (rank-based mapping)
 *
 * @param templateWidgets - Array of widgets from glowave.glowavesTemplate.widgets.value
 * @param widgets - Array of widgets from glowave.widgets
 * @returns New array of widgets with isLocked field added/synced
 */
export function syncWidgetsIsLocked<
  TTemplate extends {
    icon: { _id: string };
    position: number;
    isLocked?: boolean;
  },
  TWidget extends { icon: { _id: string }; position: number },
>(
  templateWidgets: Array<TTemplate>,
  widgets: Array<TWidget>,
): Array<TWidget & { isLocked: boolean }> {
  // Step 1: Group template widgets by icon._id
  const templateMap = new Map<
    string,
    Array<{ position: number; isLocked: boolean; originalIndex: number }>
  >();

  templateWidgets.forEach((template, index) => {
    const iconId = template.icon._id;
    if (!templateMap.has(iconId)) {
      templateMap.set(iconId, []);
    }
    templateMap.get(iconId)!.push({
      position: template.position,
      isLocked: template.isLocked ?? false,
      originalIndex: index,
    });
  });

  // Step 2: Sort each template group by position (stable sort using originalIndex as tiebreaker)
  templateMap.forEach((group) => {
    group.sort((a, b) => {
      if (a.position !== b.position) {
        return a.position - b.position;
      }
      return a.originalIndex - b.originalIndex;
    });
  });

  // Step 3: Group widgets by icon._id and create index mapping
  const widgetMap = new Map<
    string,
    Array<{ widget: TWidget; originalIndex: number; sortedIndex: number }>
  >();

  widgets.forEach((widget, index) => {
    const iconId = widget.icon._id;
    if (!widgetMap.has(iconId)) {
      widgetMap.set(iconId, []);
    }
    widgetMap.get(iconId)!.push({
      widget: widget,
      originalIndex: index,
      sortedIndex: -1, // Will be set after sorting
    });
  });

  // Step 4: Sort each widget group by position (stable sort)
  widgetMap.forEach((group) => {
    group.sort((a, b) => {
      if (a.widget.position !== b.widget.position) {
        return a.widget.position - b.widget.position;
      }
      return a.originalIndex - b.originalIndex;
    });

    // Assign sorted indices
    group.forEach((item, sortedIndex) => {
      item.sortedIndex = sortedIndex;
    });
  });

  // Step 5: Create result array preserving original order of widgets
  const result = widgets.map((widget, originalIndex) => {
    const iconId = widget.icon._id;
    const templateGroup = templateMap.get(iconId);
    const widgetGroup = widgetMap.get(iconId);

    // Case 6: Widget's icon._id not in templateWidgets => isLocked = false
    if (!templateGroup || !widgetGroup) {
      return { ...widget, isLocked: false };
    }

    // Find the sorted index of this widget in its group
    const widgetItem = widgetGroup.find(
      (item) => item.originalIndex === originalIndex,
    );

    if (!widgetItem) {
      // Should not happen, but just in case
      return { ...widget, isLocked: false };
    }

    const sortedIndex = widgetItem.sortedIndex;

    // Step 4: Map by rank-based index
    if (sortedIndex < templateGroup.length) {
      // Map widgetGroup[i].isLocked = templateGroup[i].isLocked
      return { ...widget, isLocked: templateGroup[sortedIndex].isLocked };
    } else {
      // Case 5: Widget dư (widgetGroup dài hơn templateGroup) => isLocked = false
      return { ...widget, isLocked: false };
    }
  });

  return result;
}
