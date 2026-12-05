export function imagePath(file: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/${file}`;
}
