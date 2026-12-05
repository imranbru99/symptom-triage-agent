import Link from "next/link";
import { UrgencyStamp } from "@/components/urgency-stamp";
import { dateTime, excerpt } from "@/lib/format";

export function NoteTable({
  notes,
  hrefBase,
  showAuthor = false,
}: {
  notes: {
    id: string;
    text: string;
    urgency: string;
    classified: boolean;
    createdAt: Date;
    author?: { name: string };
  }[];
  hrefBase: string;
  showAuthor?: boolean;
}) {
  if (notes.length === 0) {
    return <p className="card">No notes match this view.</p>;
  }
  return (
    <div className="table-wrap">
      <table className="data">
        <thead>
          <tr>
            <th>When</th>
            {showAuthor ? <th>Author</th> : null}
            <th>Band</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {notes.map((note) => (
            <tr key={note.id}>
              <td>{dateTime(note.createdAt)}</td>
              {showAuthor ? <td>{note.author?.name}</td> : null}
              <td>
                <UrgencyStamp urgency={note.urgency} classified={note.classified} />
              </td>
              <td>
                <Link href={`${hrefBase}/${note.id}`}>{excerpt(note.text)}</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
