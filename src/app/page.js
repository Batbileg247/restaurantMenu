'use client'

import { useState } from "react";

const menuItems = [
  {
    id: 1,
    name: "Herb-Roasted Chicken and Sausage Platter",
    price: "$24.50",
    image: "/foodIMGS/dinner1.jpeg",
    cat: "dinner",
    text: "A hearty meal featuring a crispy-skin roasted chicken breast and savory browned sausages. It is served with a side of golden fries, fresh cherry tomatoes, and a creamy garlic dipping sauce.",
  },
  {
    id: 2,
    name: "Glazed Pork with Savory Noodles",
    price: "$22.00",
    image: "/foodIMGS/dinner2.jpeg",
    cat: "dinner",
    text: "A fusion-style plate consisting of thick-cut glazed pork medallions and a slice of seared meatloaf. It's paired with tender white noodles, sautéed peppers, and pineapple for a sweet-and-savory balance.",
  },
  {
    id: 3,
    name: "Classic Iced Tea with Citrus",
    price: "$5.50",
    image: "/foodIMGS/drink1.jpeg",
    cat: "drink",
    text: "A deep amber iced tea or Long Island style mocktail served over large ice cubes. It’s garnished with a fresh orange wheel and mint, giving it a bright, refreshing look.",
  },
  {
    id: 4,
    name: "Sunset Spritzer",
    price: "$9.00",
    image: "/foodIMGS/drink2.jpeg",
    cat: "drink",
    text: "A vibrant, gradient orange-to-red sparkling drink (similar to an Aperol Spritz or Tequila Sunrise). It features fine carbonation and is garnished with dual citrus slices and fresh greenery.",
  },
  {
    id: 5,
    name: "Garden Crudité Bowl with Creamy Dip",
    price: "$14.50",
    image: "/foodIMGS/healthy1.jpeg",
    cat: "healthy",
    text: "A vibrant vegetarian bowl packed with shredded carrots, crisp lettuce, and radishes. The centerpiece is a large dollop of whipped feta or herb dip, perfect for dipping the fresh vegetable spears.",
  },
  {
    id: 6,
    name: "Mediterranean Chicken Noodle Bowl",
    price: "$18.50",
    image: "/foodIMGS/healthy2.jpeg",
    cat: "healthy",
    text: "A protein-packed bowl featuring spiced grilled chicken strips served over a bed of chilled noodles. It is garnished heavily with fresh cilantro, julienned carrots, and vine-ripened cherry tomatoes.",
  },
  {
    id: 7,
    name: "Layered Strawberry Shortcake Stack",
    price: "$11.00",
    image: "/foodIMGS/sweet1.jpeg",
    cat: "sweet",
    text: "An elegant dessert made of square-cut sponge cake layers filled with a rich berry compote. It is topped with a smooth caramel-cream glaze, cocoa nibs, and a fresh heart-shaped strawberry.",
  },
  {
    id: 8,
    name: "Layered Strawberry Shortcake Stack",
    price: "$10.50",
    image: "/foodIMGS/sweet2.jpeg",
    cat: "sweet",
    text: "A stack of fluffy pancakes or crepes layered with baked fruit slices. The top is finished with a thick swirl of vanilla cream, a drizzle of golden honey, and a sprig of fresh mint.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <header>
        <h1 className="text-[40px] pt-20 tracking-wide font-normal">
          Our Menu
        </h1>
        <div>
        </div>
      </header>
      <section>
        <Sect />
      </section>
    </div>
  )
}

const Sect = () => {
  const [render, setRender] = useState(menuItems)

  const all = () => {
    setRender(menuItems)
  }
  const sweet = () => {
    setRender(menuItems.filter(item => item.cat === "sweet"))
  }
  const healthy = () => {
    setRender(menuItems.filter(item => item.cat === "healthy"))
  }
  const lunch = () => {
    setRender(menuItems.filter(item => item.cat === "dinner"))
  }
  const shakes = () => {
    setRender(menuItems.filter(item => item.cat === "drink"))
  }
  return (<div>
    <header className="flex justify-center m-8 gap-3">
      <button onClick={all} className="cursor-pointer px-3 py-0.5 rounded-sm tracking-wide text-white bg-[#f59e0b] hover:bg-[#b45309] ">
        All
      </button>
      <button onClick={sweet} className="cursor-pointer px-3 rounded-sm text-white bg-[#f59e0b] hover:bg-[#b45309]">
        Sweet
      </button>
      <button onClick={healthy} className="cursor-pointer px-3 rounded-sm text-white bg-[#f59e0b] hover:bg-[#b45309]">
        Healthy
      </button>
      <button onClick={lunch} className="cursor-pointer px-3 rounded-sm text-white bg-[#f59e0b] hover:bg-[#b45309]">
        Lunch
      </button>
      <button onClick={shakes} className="cursor-pointer px-3 rounded-sm text-white bg-[#f59e0b] hover:bg-[#b45309]">
        Shakes
      </button>
    </header>
    <section>
      <div className="grid pt-8 pb-30 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {render.map(({ id, name, image, text, price }) => <Render key={id} name={name} image={image} text={text} price={price} />)}
      </div>
    </section>
  </div>
  )
}

const Render = ({name, image, text, price}) => {
  return <div className="bg-white rounded-sm overflow-hidden flex flex-col w-82">
    <img src={image} alt={name} className="h-60 w-full object-cover" />
    <div className="p-6">
      <div className="flex items-center pb-5 justify-between">
        <h1 className="text-xl font-semibold w-50">{name}</h1>
        <p className="text-white px-1 h-fit rounded-sm bg-[#f59e0b]">{price}</p>
      </div>
      <p className="text-gray-500">{text}</p>
    </div>
  </div>
}