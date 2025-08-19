import BluredCountdown from "./components/BluredCountdown";

export default function HomePage() {



  return (
    <div className="flex h-full justify-center relative overflow-hidden max-h-[100vh]">
      
      <img className="z-10" src="/images/mm_.jpg" alt="mount_mcKinley" />

      <BluredCountdown/>

    </div>
  );
}
