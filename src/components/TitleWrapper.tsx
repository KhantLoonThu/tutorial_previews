import React, { useEffect } from "react";

export default function TitleWrapper({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);

  return <>{children}</>;
}
