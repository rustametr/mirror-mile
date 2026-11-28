import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FormField } from '../atoms/FormField';
import { packages } from '../../data/packages';
import type { Config } from '../../types';
export function QuoteForm({config}:{config:Config}) {
 const [params]=useSearchParams();
 const [draft,setDraft]=useState('');
 const [status,setStatus]=useState('');
 function submit(event:FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form=new FormData(event.currentTarget);
  const message=['Mirror Mile detailing quote request',...['Name','Phone or email','Vehicle','Service address or ZIP','Service'].map(key=>key+': '+String(form.get(key)??''))].join('\n');
  setDraft(message);
  if(config.email) {window.location.href='mailto:'+config.email+'?subject='+encodeURIComponent('Detailing quote request')+'&body='+encodeURIComponent(message);setStatus('Your email app can send this request. Nothing has been sent automatically.');}
  else setStatus('Your quote request is ready. Copy it and send it to us on Instagram.');
 }
 return <form className="quote-form" onSubmit={submit}>
  <FormField label="Name" name="Name" autoComplete="name" required/>
  <FormField label="Phone or email" name="Phone or email" required/>
  <FormField label="Vehicle (year, make, model)" name="Vehicle" required/>
  <FormField label="Service address or ZIP" name="Service address or ZIP" required/>
  <label className="field">Service<select name="Service" defaultValue={packages.some(p=>p.name===params.get('service'))?params.get('service')!:packages[0].name}>{packages.map(p=><option key={p.name}>{p.name}</option>)}</select></label>
  <button className="button primary" type="submit">Request a quote</button>
  {status && <p role="status">{status}</p>}
  {draft && <><button className="button outline" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(draft);setStatus('Request copied. You can now send it to us.')}catch{setStatus('Copy the request text below.')}}}>Copy request</button><textarea readOnly value={draft} aria-label="Quote request"/><a href={config.instagram} target="_blank" rel="noreferrer">Open Instagram ↗</a></>}
 </form>;
}