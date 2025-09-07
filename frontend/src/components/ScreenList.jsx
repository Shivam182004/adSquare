import {ScreenCard} from "./ScreenCard";

const adSpaces = [
  {
    title: "Central Mall Display",
    location: "Downtown, New York",
    traffic: "15,000",
    price: 80,
    image: "/vite.svg",
  },
  {
    title: "Airport LED Billboard",
    location: "JFK Terminal 1",
    traffic: "25,000",
    price: 120,
    image: "/vite.svg",
  },
];

export const ScreenList = () => {
  return (
      <div className="w-full flex flex-col gap-8">
        {adSpaces.map((space, index) => (
          <ScreenCard key={index} {...space} />
        ))}
      </div>
  );
}
