import { notFound } from "next/navigation";

/** Any unknown address inside a language (e.g. /fr/xyz) shows the translated 404 page. */
export default function CatchAll() {
  notFound();
}
