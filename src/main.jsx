import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const storageKey = 'software-persona-web-records';
const priorities = ['Normal', 'Yüksek', 'Düşük'];
function loadTasks() {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(value) ? value.filter(item => item && typeof item.id === 'string' && typeof item.title === 'string').map(item => ({ ...item, completed: item.completed === true, priority: priorities.includes(item.priority) ? item.priority : 'Normal' })) : [];
  } catch { return []; }
}
function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Normal');
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('Tümü');
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [sort, setSort] = useState('newest');
  const [hideCompleted, setHideCompleted] = useState(false);
  const [removed, setRemoved] = useState(null);
  const titleInput = useRef(null);
  const editor = useRef(null);
  function openEditor(task) {
    setEditingId(task?.id || null); setTitle(task?.title || ''); setPriority(task?.priority || 'Normal');
    editor.current.showModal(); titleInput.current.focus();
  }
  function save(next, feedback) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setTasks(next);
      setMessage(feedback);
      return true;
    } catch { setMessage('Görev saklanamadı. Tarayıcının depolama izinlerini kontrol edin.'); return false; }
  }
  function resetForm() { setTitle(''); setPriority('Normal'); setEditingId(null); }
  function submit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) { setMessage('Lütfen bir görev başlığı yazın.'); titleInput.current.focus(); return; }
    const next = editingId
      ? tasks.map(task => task.id === editingId ? { ...task, title: cleanTitle, priority } : task)
      : [{ id: crypto.randomUUID(), title: cleanTitle, priority, completed: false }, ...tasks];
    if (save(next, editingId ? 'Görev güncellendi.' : 'Yeni görev eklendi.')) { resetForm(); editor.current.close(); }
  }
  function remove(id) {
    const index = tasks.findIndex(task => task.id === id);
    if (index < 0) return;
    const task = tasks[index];
    if (save(tasks.filter(task => task.id !== id), 'Görev silindi.')) {
      setRemoved({ task, index });
      if (editingId === id) resetForm();
      setDeleting(null);
    }
  }
  function undoRemove() {
    if (!removed) return;
    const next = [...tasks];
    next.splice(Math.min(removed.index, next.length), 0, removed.task);
    if (save(next, 'Görev geri alındı.')) setRemoved(null);
  }
  const completed = tasks.filter(task => task.completed).length;
  const visible = tasks.filter(task => (filter === 'Tümü' || (filter === 'Tamamlanan' ? task.completed : !task.completed)) && !(filter === 'Tümü' && hideCompleted && task.completed) && task.title.toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr')));
  if (sort === 'priority') {
    const rank = { 'Yüksek': 0, 'Normal': 1, 'Düşük': 2 };
    visible.sort((a, b) => rank[a.priority] - rank[b.priority]);
  } else if (sort === 'title') visible.sort((a, b) => a.title.localeCompare(b.title, 'tr'));
  const names = {'Tümü':'Tüm görevler', 'Devam eden':'Devam eden', 'Tamamlanan':'Tamamlanan'};
  const icons = [<><path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"/></>,<><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></>,<><circle cx="12" cy="12" r="8"/><path d="m8 12 3 3 5-6"/></>];
  return <div className="app">
    <aside className="sidebar">
      <a className="brand" href="./"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="m7 12 3 3 7-7"/></svg>Adım</a>
      <div className="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg><label className="sr-only" htmlFor="search">Görevlerde ara</label><input id="search" type="search" placeholder="Ara" value={query} onChange={event=>setQuery(event.target.value)}/></div>
      <p className="sidebar-label">Listelerim</p>
      <nav aria-label="Görev listeleri">{['Tümü','Devam eden','Tamamlanan'].map((value,index)=><button key={value} className={filter===value ? 'nav-item selected':'nav-item'} aria-pressed={filter===value} onClick={()=>{setFilter(value);setDeleting(null);}}><span className={`nav-icon icon-${index}`}><svg viewBox="0 0 24 24" aria-hidden="true">{icons[index]}</svg></span><span>{names[value]}</span><span className="count">{index===0 ? tasks.length:index===1 ? tasks.length-completed:completed}</span></button>)}</nav>
      <div className="sidebar-bottom"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V6a6 6 0 0 1 12 0v3M4 9h16v13H4z"/></svg>Bu tarayıcıda saklanır</div>
    </aside>
    <main>
      <div className="toolbar"><span>Kişisel</span><button className="add-button" onClick={()=>openEditor()} aria-label="Yeni görev"><span aria-hidden="true">＋</span>Yeni görev</button></div>
      <section className="list-area" aria-labelledby="page-title"><header><h1 id="page-title">{names[filter]}</h1><span className="total">{visible.length}</span></header>
      <div className="view-controls"><div className="sort-control"><label htmlFor="sort">Sırala</label><select id="sort" value={sort} onChange={event=>setSort(event.target.value)}><option value="newest">Eklenme sırası</option><option value="priority">Öncelik</option><option value="title">Başlık (A–Z)</option></select></div>{filter === 'Tümü' && <label className="hide-control"><input type="checkbox" checked={hideCompleted} onChange={event=>setHideCompleted(event.target.checked)}/>Tamamlananları gizle</label>}</div>
      {query && <p className="search-caption">“{query}” için sonuçlar</p>}
      {visible.length===0 ? <div className="empty"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="13" y="9" width="38" height="47" rx="5"/><path d="M24 23h17M24 33h17M24 43h10"/></svg><h2>{tasks.length ? 'Görev bulunamadı':'Henüz görev yok'}</h2><p>{tasks.length ? 'Aramanı veya seçili listeyi değiştirebilirsin.':'Başlamak için yeni bir görev ekle.'}</p><button onClick={()=>openEditor()}>Görev ekle</button></div> : <ul className="tasks">{visible.map(task=><li key={task.id} className={task.completed ? 'is-complete':''}><input className="check" type="checkbox" checked={task.completed} aria-label={`${task.title} görevini ${task.completed ? 'devam ediyor':'tamamlandı'} olarak işaretle`} onChange={()=>save(tasks.map(item=>item.id===task.id ? {...item,completed:!item.completed}:item),task.completed ? 'Görev yeniden açıldı.':'Görev tamamlandı.')}/><button className="task-body" onClick={()=>openEditor(task)} aria-label={`${task.title} görevini düzenle`}><span className="task-title">{task.title}</span><span className={`priority p-${priorities.indexOf(task.priority)}`}>{task.priority==='Yüksek' && <span aria-hidden="true">!! </span>}{task.priority} öncelik</span></button><div className="row-actions">{deleting===task.id ? <><span className="confirm-label">Silinsin mi?</span><button className="confirm" onClick={()=>remove(task.id)}>Sil</button><button className="cancel" onClick={()=>setDeleting(null)}>Vazgeç</button></> : <button className="trash" aria-label={`${task.title} görevini sil`} onClick={()=>setDeleting(task.id)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M9 4h6l1 3M7 7l1 14h8l1-14M10 11v6m4-6v6"/></svg></button>}</div></li>)}</ul>}
      {visible.length>0 && <button className="inline-add" onClick={()=>openEditor()}><span aria-hidden="true">＋</span>Yeni görev</button>}
      <div className="list-summary">{completed} tamamlanan<span>·</span>{tasks.length-completed} devam eden</div>
      <div className="feedback"><p role="status">{message}</p>{removed && <button onClick={undoRemove}>Son silmeyi geri al</button>}</div>
      </section>
    </main>
    <dialog aria-labelledby="editor-title" ref={editor} onClose={resetForm} onClick={event=>{if(event.target===editor.current) editor.current.close();}}><form onSubmit={submit}><div className="dialog-header"><h2 id="editor-title">{editingId ? 'Görevi düzenle':'Yeni görev'}</h2><button type="button" className="close" aria-label="Kapat" onClick={()=>editor.current.close()}>×</button></div><label htmlFor="title">Başlık</label><textarea ref={titleInput} id="title" value={title} onChange={event=>setTitle(event.target.value)} maxLength={120} placeholder="Ne yapılması gerekiyor?" required rows={3} autoFocus/><div className="priority-field"><label htmlFor="priority">Öncelik</label><select id="priority" value={priority} onChange={event=>setPriority(event.target.value)}>{priorities.map(value=><option key={value}>{value}</option>)}</select></div><div className="dialog-footer"><button className="cancel-button" type="button" onClick={()=>editor.current.close()}>Vazgeç</button><button className="save-button" type="submit">{editingId ? 'Kaydet':'Ekle'}</button></div></form></dialog>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);

