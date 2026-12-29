import type { ImgHTMLAttributes } from "react";

type MockImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  fill?: boolean;
  priority?: boolean;
};

/** Remove props exclusivas do next/image antes de repassar ao <img>. */
export default function MockImage(props: MockImageProps) {
  const { alt = "", ...rest } = props;
  delete rest.fill;
  delete rest.priority;
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={alt} {...rest} />;
}
