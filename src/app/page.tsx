import Sample from "@/components/Sample";
import Sample2 from "@/components/Sample2";
import ShowName from "@/components/ShowName";
import Image from "next/image";
// import { useState } from "react";

export default function Home() {
  // const [name, setName] = useState('Zoople')   
  console.log("My page");
  
  return (
    <div className="">
      <h1 className="">Hello</h1>
      <h1>World</h1>
      <Sample name="Zoople Kochi"/>
      <Sample2 name="Zoople Calicut"/>
      <ShowName name="ABC" age="4"/>
    </div>
  );
}
