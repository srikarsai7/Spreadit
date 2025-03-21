"use client";

import { UploadButton } from "@/lib/uploadthing-utils";
import { updatePfp } from "@/app/actions/update-pfp";

export default function PfpUploadButton() {
  return (
    <UploadButton
      endpoint="imageUploader"
      onClientUploadComplete={(res) => {
        updatePfp(res[0].ufsUrl);
      }}
      onUploadError={(error: Error) => {
        alert(`ERROR! ${error.message}`);
      }}
      appearance={{
        button:
          "bg-blue-500 hover:bg-blue-600 text-white font-semibold py-0 px-3 rounded transition-colors duration-200 text-xs h-8",
        container:
          "flex flex-col items-center gap-2 border-gray-300 bg-white/5 p-4 rounded-lg",
        allowedContent: "text-sm text-gray-500",
      }}
    />
  );
}
