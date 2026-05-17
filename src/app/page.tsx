import UploadFile from "@/components/upload-file";

export default function Home() {
  return (
    <div className="space-y-4 p-6">
      <h1 className="text-center font-bold text-5xl">Image upload</h1>
      <UploadFile />
    </div>
  );
}
