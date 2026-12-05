import AllCategory from "./Category/AllCategory";
import BooksByYear from "./books/BooksByYear";
import LatestBook from "./books/LatestBook";
export default function HomePage() {
  return (
    <div className="mx-auto bg-background p-8 container fle flex-col">
      <AllCategory></AllCategory>
      <LatestBook></LatestBook>
      <BooksByYear></BooksByYear>
    </div>
  );
}
