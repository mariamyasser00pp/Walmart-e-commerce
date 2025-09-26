import Mainslider from "./_components/Mainslider/Mainslider";
import Categoryslider from "./_components/Categoryslider/Categoryslider";
import Products from "./products/page";

export default function Home() {
  return (
    <>
      <Mainslider />
      <Categoryslider />
      <Products />
    </>
  );
}
