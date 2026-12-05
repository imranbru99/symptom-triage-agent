import { ActionForm } from "@/components/action-form";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { requirePermission } from "@/lib/auth";
import { dateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { deleteMediaAction, uploadMediaAction } from "@/server/content-actions";

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("media.manage");
  const query = await searchParams;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" }, include: { uploadedBy: true } });
  return (
    <div className="stack">
      <PageHeader
        kicker="Media"
        title="Files for the site"
        lede="These files are attachments for the desk. They are not read as symptoms, and they are not interpreted as images of a body."
      />
      <Flash notice={query.notice} />
      <ActionForm action={uploadMediaAction} className="stack card">
        <label>
          <span>File</span>
          <input name="file" type="file" required />
        </label>
        <label>
          <span>Alt text</span>
          <input name="alt" />
        </label>
        <SubmitButton>Upload</SubmitButton>
      </ActionForm>
      {assets.map((asset) => (
        <article key={asset.id} className="card stack">
          <p>
            <a href={asset.url}>{asset.filename}</a>
          </p>
          <p className="fine">
            {asset.mimeType} · {asset.size} bytes · {dateTime(asset.createdAt)} · {asset.uploadedBy?.name || "Unknown"}
          </p>
          {asset.alt ? <p>{asset.alt}</p> : null}
          <form action={deleteMediaAction}>
            <input type="hidden" name="id" value={asset.id} />
            <button className="btn btn-small" type="submit">
              Delete file
            </button>
          </form>
        </article>
      ))}
    </div>
  );
}
