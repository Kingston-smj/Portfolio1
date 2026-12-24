const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;

export type Photo = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

export const photos: Photo[] = [
  {
    id: "switches",
    src: asset("photos/1.jpg"),
    alt: "Working on network switches during an IT internship",
    caption: "Hands-on with network switches",
  },
  {
    id: "depot",
    src: asset("photos/2.jpg"),
    alt: "Preparing for a routine check of internet services at a depot",
    caption: "Routine check at the depot",
  },
  {
    id: "presentation",
    src: asset("photos/3.jpg"),
    alt: "Giving a weekly presentation during an internship",
    caption: "Weekly presentation",
  },
  {
    id: "rooftop",
    src: asset("photos/4.jpg"),
    alt: "On the rooftop beside communications equipment at a depot",
    caption: "On site, above Lagos",
  },
  {
    id: "portrait",
    src: asset("photos/5.jpg"),
    alt: "Portrait of Oluwaseyifunmi Adesola Gabriel",
    caption: "Oluwaseyifunmi Adesola Gabriel",
  },
];

export const portraitPhoto = photos.find((photo) => photo.id === "portrait")!;

export const fieldPhotos = photos.filter((photo) => photo.id !== "portrait");
