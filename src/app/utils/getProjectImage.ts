export function getProjectImage(image?: string) {
  return image && image.startsWith("/projects/")
    ? image
    : "/projects/dummy.png";
}
