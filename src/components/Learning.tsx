import Link from 'next/link'
﻿import { useState } from 'react';
import { ArrowUpRight, Github, Instagram, Linkedin, Youtube, Power, Zap, Layers, Play } from 'lucide-react';
import { profileData } from '../data/profile';
import { Section } from './layout/Section';

const { systemcraft, youtube, instagram, linkedin, github } = profileData.contacts;
const channels = [
  { name: 'YouTube', url: youtube, Icon: Youtube, handle: '@easy-explain-tech' },
  { name: 'Instagram', url: instagram, Icon: Instagram, handle: '@easy.explain.tech' },
];

function Rack({ x, y, load }: { x: number; y: number; load: number }) {
  const light = load === 0 ? '#647476' : load === 100 ? '#ffb56f' : '#78ffca';
  return (
    <g transform={'translate(' + x + ' ' + y + ')'}>
      <path d="M-45 0 0 -23 45 0 0 23Z" fill="#061111" stroke={light} />
      {[0, 1, 2].map(i => (
        <g key={i} transform={'translate(0 ' + (-6 - i * 21) + ')'} stroke="#809f9a" strokeLinejoin="round">
          <path d="M-37 -20 0 -39 37 -20 0 -1Z" fill="url(#rack-top)" />
          <path d="M0 -1 37 -20V-3L0 16Z" fill="#182e31" />
          <path d="M-37 -20 0 -1V16L-37 -3Z" fill="#30484b" />
          <g transform="translate(-32 -11) skewY(27)" stroke="none">
            <rect width="21" height="4" rx="2" fill="#081b1c" />
            <rect width={load * .21} height="4" rx="2" fill={light} />
            <circle cx="27" cy="2" r="2" fill={light} />
          </g>
          <path d="M7 -1v8m5 -10v8m5 -11v8m5 -10v8" stroke="#567174" />
        </g>
      ))}
      <text y="47" textAnchor="middle" fill={light} className="text-[21px] sm:text-[17px]" fontFamily="monospace">{load ? load + '%' : 'OFF'}</text>
    </g>
  );
}

function Network({ load, offline, spike }: { load: number; offline: boolean; spike: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 544 310" className="w-full">
      <defs>
        <pattern id="iso-grid" width="54" height="28" patternUnits="userSpaceOnUse">
          <path d="M0 14 27 0 54 14 27 28Z" stroke="#89bfb5" opacity=".16" fill="none" />
        </pattern>
        <linearGradient id="rack-top" x2="1" y2="1">
          <stop stopColor="#e0f2ea" /><stop offset="1" stopColor="#6d908c" />
        </linearGradient>
        <radialGradient id="lab-fade"><stop offset=".35" stopColor="white" /><stop offset="1" /></radialGradient>
        <mask id="grid-mask"><ellipse cx="275" cy="170" rx="335" ry="195" fill="url(#lab-fade)" /></mask>
      </defs>
      <rect width="544" height="310" fill="url(#iso-grid)" mask="url(#grid-mask)" />
      {['M16 270 166 192','M166 192 294 126','M166 192 230 225 371 152','M166 192 300 261 470 173'].map((d,i) => (
        <g key={d + load} fill="none" strokeWidth="3" strokeLinecap="round">
          <path d={d} stroke="#42605f" />
          {!(offline && i === 3) && <path d={d} className="lab-packets" stroke={i ? '#83fcd1' : '#ffc17c'} strokeDasharray={spike ? '6 12' : '6 30'} />}
        </g>
      ))}
      <g stroke="#9fffe3" strokeLinejoin="round">
        <path d="M111 174 166 146 221 174V194L166 222 111 194Z" fill="#174642" />
        <path d="M111 174 166 202 221 174 166 146Z" fill="#87f3c9" />
        <path d="M111 187 166 215 221 187" fill="none" />
        <path d="M145 185 183 165m-19 10 17 9m-16-10-16-8" stroke="#163b39" strokeWidth="4" />
      </g>
      <text x="166" y="262" fill="#b2d3cc" textAnchor="middle" className="text-[21px] sm:text-[16px]">Load balancer</text>
      <Rack x={294} y={116} load={load} />
      <Rack x={386} y={164} load={load} />
      <Rack x={478} y={212} load={offline ? 0 : load} />
    </svg>
  );
}

export function Learning() {
  const [spike, setSpike] = useState(false);
  const [offline, setOffline] = useState(false);
  const demand = spike ? 270 : 120;
  const capacity = offline ? 200 : 300;
  const served = Math.min(capacity, demand);
  const load = Math.round(100 * served / capacity);

  return (
    <Section id="learn" index="02b" label="Teaching" title="Learn with me">
      <article className="overflow-hidden rounded-3xl bg-[#0c1b1c] text-[#eef8f4] ring-1 ring-inset ring-[#284140]">
        <div className="grid items-center bg-[radial-gradient(ellipse_at_75%_42%,#193f3d,transparent_56%)] md:grid-cols-[43%_57%]">
          <div className="px-6 pt-7 sm:px-9 md:pr-0 md:pb-9 lg:pl-11 lg:pt-10">
            <h3 className="flex items-center gap-2 text-lg font-medium"><Layers className="text-[#84f8cc]" />SystemCraft</h3>
            <p className="mt-6 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.04] tracking-[-.045em]">Can you keep <br />the servers <em className="font-normal text-[#84f8cc]">up?</em></p>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#bed1cd]">Each server handles 100 requests per second. Try a traffic spike, then switch one server off.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" aria-pressed={spike} onClick={() => setSpike(!spike)} className="lab-button"><Zap size={16} />{spike ? 'Reset traffic' : 'Spike traffic'}</button>
              <button type="button" aria-pressed={offline} onClick={() => setOffline(!offline)} className="lab-button"><Power size={16} />{offline ? 'Restore server' : 'Stop server'}</button>
            </div>
          </div>
          <Network load={load} offline={offline} spike={spike} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/10 bg-black/15 px-6 py-5 sm:px-9 lg:px-11">
          <div role="status" className="tabular-nums">
            <div className="flex items-center gap-2 font-medium">
              <span className={'size-2 rounded-full ' + (served < demand ? 'bg-orange-300' : 'bg-emerald-300')} />
              {served} of {demand} requests served per second
            </div>
            <p className="mt-1 text-sm text-[#bed1cd]">{served < demand ? demand - served + ' requests drop each second. Bring the third server back online.' : 'The load balancer splits traffic evenly. Each active server is at ' + load + '%.'}</p>
          </div>
          <Link href={systemcraft} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-[#84f8cc] px-5 py-3 text-sm font-medium text-[#102726] hover:bg-white">Explore SystemCraft <ArrowUpRight size={17} /></Link>
        </div>
      </article>
      <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-5 rounded-2xl border border-line bg-raised p-6 sm:px-9 lg:px-11">
        <div className="flex grow items-center gap-4">
          <div className="relative grid size-14 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
            <Play size={24} fill="currentColor" />
            <span className="absolute inset-1 rounded-full border border-dashed border-accent/60" />
          </div>
          <div>
            <h3 className="text-xl font-medium tracking-tight text-ink">Easy Explain Tech</h3>
            <p className="mt-1 text-sm">My short videos on how technology works.</p>
          </div>
        </div>
        {channels.map(({ name, url, Icon, handle }) => (
          <Link key={name} href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-ink hover:text-accent">
            <Icon aria-hidden="true" />
            <span>{name}<span className="block text-sm text-muted">{handle}</span></span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <span>Pavandeep Kumar</span>
        <Link className="inline-flex items-center gap-2 text-ink hover:text-accent" href={linkedin} rel="me"><Linkedin size={16} />LinkedIn</Link>
        <Link className="inline-flex items-center gap-2 text-ink hover:text-accent" href={github} rel="me"><Github size={16} />GitHub</Link>
      </div>
    </Section>
  );
}
