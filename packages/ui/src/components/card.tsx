import * as React from "react";

type CardRootProps<T extends React.ElementType> = {
  as?: T;
  interactive?: boolean;
} & React.ComponentPropsWithoutRef<T>;

function Root<T extends React.ElementType = "div">({
  as,
  interactive = false,
  ...props
}: CardRootProps<T>) {
  const Component = as || "div";

  return (
    <Component
      {...props}
      tabIndex={interactive ? 0 : undefined}
      data-interactive={interactive ? "" : undefined}
    />
  );
}

function Header(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} data-slot="header" />;
}

function Body(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} data-slot="body" />;
}

function Footer(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} data-slot="footer" />;
}

export const Card = {
  Root,
  Header,
  Body,
  Footer,
};
