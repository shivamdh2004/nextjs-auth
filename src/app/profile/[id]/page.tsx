export default function userProfile({params}:any) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p className="text-4xl ">Welcome to your profile page! 
        <span className="font-bold p-2 rounded-2xl ">{params.id}</span>
        </p>
    </div>
  );
}
