(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const initials = n => n.split(/\s+/).slice(0, 2).map(w => w[0]).join("");
  const avatar = (p, big) => p.photo
    ? `<img class="avatar${big ? " big" : ""}" src="${esc(p.photo)}" alt="">`
    : `<div class="avatar${big ? " big" : ""}" aria-hidden="true">${esc(initials(p.name))}</div>`;

  // Team page: cards grouped by role
  const root = document.getElementById("team-root");
  if (root) {
    root.innerHTML = GROUPS.map(g => {
      const list = PEOPLE.filter(p => p.group === g);
      if (!list.length) return "";
      const cards = list.map(p => {
        const inner = `${avatar(p)}<h3>${esc(p.name)}</h3><p class="role">${esc(p.role)}</p>${p.short ? `<p>${esc(p.short)}</p>` : ""}`;
        return p.bio
          ? `<a class="person is-link" href="person.html?id=${encodeURIComponent(p.id)}">${inner}</a>`
          : `<div class="person">${inner}</div>`;
      }).join("");
      return `<h2>${esc(g)}</h2><div class="people">${cards}</div>`;
    }).join("");
  }

  // Person page: reads ?id= from the address
  const slot = document.getElementById("person-root");
  if (slot) {
    const id = new URLSearchParams(location.search).get("id");
    const p = PEOPLE.find(x => x.id === id && x.bio);
    if (!p) {
      document.title = "Person not found | Lab Name";
      slot.innerHTML = `<h1>Person not found</h1><p>That team member does not exist. <a href="team.html">Go to the team page</a>.</p>`;
      return;
    }
    document.title = `${p.name} | Lab Name`;
    const contact = [];
    if (p.email) contact.push(`<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`);
    (p.links || []).forEach(l => contact.push(`<a href="${esc(l.url)}">${esc(l.label)}</a>`));
    slot.innerHTML = `
      <p class="back"><a href="team.html">Back to team</a></p>
      <div class="profile">
        <aside>
          ${avatar(p, true)}
          ${contact.length ? `<h2>Contact</h2><ul class="plain">${contact.map(c => `<li>${c}</li>`).join("")}</ul>` : ""}
          ${p.interests && p.interests.length ? `<h2>Interests</h2><ul class="plain">${p.interests.map(i => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}
        </aside>
        <div>
          <h1>${esc(p.name)}</h1>
          <p class="role lede">${esc(p.role)}</p>
          ${p.bio.map(t => `<p>${t}</p>`).join("")}
        </div>
      </div>`;
  }
})();
