import type { Component } from 'svelte';

// Bahasa
import JavascriptIcon from '~icons/simple-icons/javascript';
import TypescriptIcon from '~icons/simple-icons/typescript';
import PythonIcon from '~icons/simple-icons/python';
import PhpIcon from '~icons/simple-icons/php';
import GoIcon from '~icons/simple-icons/go';

// Framework & runtime
import ReactIcon from '~icons/simple-icons/react';
import NextdotjsIcon from '~icons/simple-icons/nextdotjs';
import SvelteIcon from '~icons/simple-icons/svelte';
import NodedotjsIcon from '~icons/simple-icons/nodedotjs';
import LaravelIcon from '~icons/simple-icons/laravel';
import FastapiIcon from '~icons/simple-icons/fastapi';

// Database & storage
import PostgresqlIcon from '~icons/simple-icons/postgresql';
import MysqlIcon from '~icons/simple-icons/mysql';
import SupabaseIcon from '~icons/simple-icons/supabase';
import AppwriteIcon from '~icons/simple-icons/appwrite';

// Infrastruktur
import DockerIcon from '~icons/simple-icons/docker';
import NginxIcon from '~icons/simple-icons/nginx';
import LinuxIcon from '~icons/simple-icons/linux';
import GithubactionsIcon from '~icons/simple-icons/githubactions';
import GooglecloudIcon from '~icons/simple-icons/googlecloud';
import CloudflareIcon from '~icons/simple-icons/cloudflare';

// Tools
import GitIcon from '~icons/simple-icons/git';
import GithubIcon from '~icons/simple-icons/github';
import GitlabIcon from '~icons/simple-icons/gitlab';
import VisualstudiocodeIcon from '~icons/simple-icons/visualstudiocode';
import YaakIcon from '~icons/simple-icons/yaak';

export interface TechMeta {
	icon: Component;
	color: string;
}

const adaptive = (light: string, dark: string) => `light-dark(${light}, ${dark})`;
const cloudflareColor = adaptive('#C2620E', '#F38020');

export const techIcons: Record<string, TechMeta> = {
	// Bahasa
	JavaScript: { icon: JavascriptIcon, color: adaptive('#8F7F00', '#F7DF1E') },
	TypeScript: { icon: TypescriptIcon, color: '#3178C6' },
	Python: { icon: PythonIcon, color: '#3776AB' },
	PHP: { icon: PhpIcon, color: '#777BB4' },
	Go: { icon: GoIcon, color: adaptive('#007D9C', '#00ADD8') },

	// Framework & runtime
	React: { icon: ReactIcon, color: adaptive('#087EA4', '#61DAFB') },
	'Next.js': { icon: NextdotjsIcon, color: 'currentColor' },
	Svelte: { icon: SvelteIcon, color: '#FF3E00' },
	SvelteKit: { icon: SvelteIcon, color: '#FF3E00' },
	'Node.js': { icon: NodedotjsIcon, color: '#5FA04E' },
	Laravel: { icon: LaravelIcon, color: '#FF2D20' },
	FastAPI: { icon: FastapiIcon, color: '#009688' },

	// Database & storage
	PostgreSQL: { icon: PostgresqlIcon, color: '#4169E1' },
	MySQL: { icon: MysqlIcon, color: '#4479A1' },
	Supabase: { icon: SupabaseIcon, color: adaptive('#1F8A5B', '#3FCF8E') },
	Appwrite: { icon: AppwriteIcon, color: '#FD366E' },
	'Cloudflare R2': { icon: CloudflareIcon, color: cloudflareColor },

	// Infrastruktur
	Docker: { icon: DockerIcon, color: '#6172FF' },
	Nginx: { icon: NginxIcon, color: '#009639' },
	Linux: { icon: LinuxIcon, color: adaptive('#8A6A00', '#FCC624') },
	'GitHub Actions': { icon: GithubactionsIcon, color: '#2088FF' },
	'Google Cloud': { icon: GooglecloudIcon, color: '#4285F4' },
	Cloudflare: { icon: CloudflareIcon, color: cloudflareColor },

	// Tools
	Git: { icon: GitIcon, color: '#F03C2E' },
	GitHub: { icon: GithubIcon, color: 'currentColor' },
	GitLab: { icon: GitlabIcon, color: adaptive('#D9530F', '#FC6D26') },
	'VS Code': { icon: VisualstudiocodeIcon, color: '#007ACC' },
	Yaak: { icon: YaakIcon, color: '#814EDF' }
};
