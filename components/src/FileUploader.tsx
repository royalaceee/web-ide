import { ChangeEvent, useState } from "react";

type UploadStatus = "idle" | "uploading" | "success" | "error";

// UNCHANGED VERSION HERE 
// export default function FileUploader() {
//     const [file, setFile] = useState<File | null>(null);
//     const [status, setStatus] = useState<UploadStatus>("idle");

//     function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
//         if (e.target.files) {
//             setFile(e.target.files[0]); //hardcoding for the first file for now
//         }
//     }

//     async function handleFileUpload() {
//         if (!file) return;

//         setStatus("uploading");

//         const formData = new FormData();
//         formData.append('file', file);

//         try {
//             await
//                 //await "awaits" a fetch request
//                 //this would be where the backend comes in
//                 setStatus("success");
//         } catch {
//             setStatus("error");
//         };
//     }

//     return (
//         <div>
//             <input type="file" onChange={handleFileChange} />
//             {file && status != "uploading" &&
//                 <button onClick={handleFileUpload}>Upload</button>
//             }
//         </div>
//     );
// }


// EXPERIMENTAL VERSION
export default function FileUploader() {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<UploadStatus>("idle");

    function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
        if (e.target.files) {
            setFile(e.target.files[0]); //hardcoding for the first file for now
        }
    }

    async function handleFileUpload() {
        if (!file) return;

        setStatus("uploading");

        const formData = new FormData();
        formData.append('file', file);

        try {
            await
                //await "awaits" a fetch request
                //this would be where the backend comes in
                setStatus("success");
        } catch {
            setStatus("error");
        };
    }

    return (
        <div>
            <input type="file" onChange={handleFileChange} />
            {file && status != "uploading" &&
                <button onClick={handleFileUpload}>Upload</button>
            }
        </div>
    );
}