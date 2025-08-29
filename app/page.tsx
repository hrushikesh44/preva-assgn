import { DocsLayout } from "@/components/sticky-scroll";


export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="h-screen w-screen flex items-center justify-center text-6xl text-center">
        Hey, scroll down for the component
      </div>
      <DocsLayout />
      <div className="h-screen w-screen flex items-center justify-center text-6xl">
       That is it 
      </div>
    </div>
  );
}
