
import { Link } from "react-router-dom"
import NoteCard from "../components/NoteCard"
import { useAuthState } from "../contextapi/AuthState"
import { useEffect } from "react"

const Notes = ({ category }) => {
  const { notes, fetchyourNotes, fetcPublicNotes } = useAuthState()
  useEffect(() => {
    if (category == "public") {
      fetcPublicNotes();
    } else {
      fetchyourNotes();
    }
  }, [category]);
  return (
    <>
      <div className="mx-auto pt-12 px-6 max-w-xl text-center">
        <h1 className="text-3xl capitalize pb-10 font-bold dark:text-gray-800 sm:text-5xl">
          Your Notes on cloud <br />
          <strong className="font-bold text-red-700 p-3 sm:block"> - safe and secure </strong>
        </h1>
        <Link to="/createnote" className="px-6 py-3 text-lg font-semibold rounded dark:bg-rose-600 dark:text-gray-50">Create Notes</Link>
        <Link to="/yournotes" className="px-6 py-3 text-lg font-semibold rounded dark:bg-rose-600 dark:text-gray-50">Your Notes</Link>
      </div>
      <div className="px-6 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
        <h1 className='text-3xl pb-10 font-bold leading-none max-md:text-xl'>{category == "private" ? "Your" : "Avalable"} <span className='text-rose-500'>Notes</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6 inline">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
          </svg>

        </h1>
        <div className="grid gap-8 lg:grid-cols-3 md:grid-cols-2">
          {/* //All Notes */}
          {notes.length > 0 ? notes.map((elm, index) =>
            <NoteCard
              noteId={elm?._id}
              title={elm?.title}
              description={elm?.description}
              tag={elm?.tag}
              image={elm?.image}
              isPrivate={elm?.isPrivate}
              updatedAt={elm?.updatedAt}
              userId={elm?.createdBy?._id}
              category={category}
              userName={elm?.createdBy.name}
              email={elm?.createdBy.email}
            />
          )
            : <div className="text-center my-3xl font-bold">No Notes Avalable</div>}
        </div>
      </div>
    </>
  )
}

export default Notes