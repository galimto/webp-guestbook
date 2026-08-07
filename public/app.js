const { url, anonKey } = window.SUPABASE_CONFIG;
const db = window.supabase.createClient(url, anonKey);

const form = document.getElementById("form");
const nameEl = document.getElementById("name");
const messageEl = document.getElementById("message");
const button = form.querySelector("button");
const statusEl = document.getElementById("status");
const listEl = document.getElementById("list");

function setStatus(text, isError = false) {
  statusEl.textContent = text;
  statusEl.classList.toggle("error", isError);
}

function formatDate(iso) {
  return new Date(iso).toLocaleString("ko-KR");
}

async function loadEntries() {
  const { data, error } = await db
    .from("guestbook")
    .select("id, name, message, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    setStatus(`불러오기 실패: ${error.message}`, true);
    return;
  }

  listEl.replaceChildren(
    ...data.map((row) => {
      const li = document.createElement("li");

      const meta = document.createElement("div");
      meta.className = "meta";
      const name = document.createElement("span");
      name.className = "name";
      name.textContent = row.name;
      meta.append(name, ` · ${formatDate(row.created_at)}`);

      const body = document.createElement("div");
      body.className = "body";
      body.textContent = row.message;

      li.append(meta, body);
      return li;
    })
  );

  if (data.length === 0) setStatus("아직 글이 없습니다. 첫 글을 남겨보세요.");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  button.disabled = true;
  setStatus("저장 중...");

  const { error } = await db.from("guestbook").insert({
    name: nameEl.value.trim(),
    message: messageEl.value.trim(),
  });

  button.disabled = false;

  if (error) {
    setStatus(`저장 실패: ${error.message}`, true);
    return;
  }

  form.reset();
  setStatus("등록되었습니다.");
  await loadEntries();
});

if (url.includes("YOUR-PROJECT-REF")) {
  setStatus("public/config.js 에 Supabase URL 과 anon key 를 채워주세요.", true);
} else {
  loadEntries();
}
