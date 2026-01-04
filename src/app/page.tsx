export default function Home() {
  // console.log('test')

  const randomName = (name2: any) => {
    const name = "Ali";
    return <span> {name} </span>;
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div>first page</div>
      {randomName(1)}
    </div>
  );
}
