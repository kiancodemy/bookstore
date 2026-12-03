import AllCategory from "./Category/AllCategory";
import BooksByYear from "./books/BooksByYear";
export default function HomePage() {
  return (
    <div className="mx-auto bg-background p-8 container fle flex-col">
      <AllCategory></AllCategory>
      <BooksByYear></BooksByYear>
    </div>
  );
}
