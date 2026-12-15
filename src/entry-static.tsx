import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { App } from "./App";
import { FieldNotesIndexPage } from "./pages/FieldNotesIndexPage";
import { GalleryPage } from "./pages/GalleryPage";
import { TrainingPage } from "./pages/TrainingPage";
import { BRAND, EVENTS, FAQ_ITEMS, FIELD_NOTES, TRAINING_PAGES, TRAINING_PROGRAMS } from "./data";

export { BRAND, EVENTS, FAQ_ITEMS, FIELD_NOTES, TRAINING_PAGES, TRAINING_PROGRAMS };

export const renderHome = () => renderToString(<App />);

export const renderTraining = (slug: string) => {
  const page = TRAINING_PAGES.find((item) => item.slug === slug);
  if (!page) throw new Error(`Unknown training page: ${slug}`);
  return renderToStaticMarkup(<TrainingPage page={page} />);
};

export const renderGallery = () => renderToStaticMarkup(<GalleryPage />);

export const renderFieldNotesIndex = () => renderToStaticMarkup(<FieldNotesIndexPage />);
