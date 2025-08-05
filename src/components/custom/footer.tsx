// src/components/custom/Footer.tsx
export default function CustomeFooter() {
    return (
     <div className="h-40">
         <footer className="w-full  py-6 text-center">
        <span className="text-sm dark:text-white">
          &copy; {new Date().getFullYear()} Created By
          <a
            href="https://www.linkedin.com/in/iamprathameshmore/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="hover:underline text-blue-500 ml-2">
              @iamprathameshmore
            </span>
          </a>
        </span>
      </footer>
     </div>
    );
  }
  