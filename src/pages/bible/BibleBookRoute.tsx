import { useParams } from "react-router-dom";
import { isBibleBookSlug } from "@/lib/bibleBooks";
import BibleBookPage from "@/pages/bible/BibleBookPage";
import NotFound from "@/pages/NotFound";

/** `/bible/:book` is reserved for the 66 books; guides live under `/bible-guides/`. */
export default function BibleBookRoute() {
  const { book } = useParams<{ book: string }>();
  return isBibleBookSlug(book) ? <BibleBookPage /> : <NotFound />;
}
