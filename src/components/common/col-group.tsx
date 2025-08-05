import React from "react";
interface ColGroupProps {
  list: number[];
  paddingX?: number;
}
function isEqual(prev: ColGroupProps, next: ColGroupProps) {
  return (
    prev.list.length === next.list.length &&
    prev.list.every((item, index) => item === next.list[index])
  );
}

const ColGroup = React.memo(function ColGroup({ list = [], paddingX = 24 }) {
  const containerWidth = React.useMemo(
    () => list.reduce((acc, curr) => acc + curr, 0) + paddingX * list.length,
    [list, paddingX],
  );

  return (
    <colgroup>
      {list.map((width, index) => {
        const size = `calc(${((+width + +paddingX) / containerWidth) * 100}%)`;

        return (
          <col
            span={1}
            key={index}
            style={{
              width: size,
              minWidth: size,
              maxWidth: size,
            }}
          />
        );
      })}
    </colgroup>
  );
}, isEqual);
ColGroup.displayName = "ColGroup";

export default ColGroup;
