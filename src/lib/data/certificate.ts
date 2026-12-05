import bigData from '#lib/assets/certificates/big-data.webp';
import completionAi from '#lib/assets/certificates/completion-ai.webp';
import cybersecurityEssentials from '#lib/assets/certificates/cybersecurity-essentials.webp';
import fullstackOpen from '#lib/assets/certificates/fullstack-open.webp';
import hacktiv8AiAgent from '#lib/assets/certificates/hacktiv8-ai-agent-programming.webp';
import loadBalancing from '#lib/assets/certificates/loadBalancer.webp';
import terraform from '#lib/assets/certificates/terraform.webp';
import protectFromDataLoss from '#lib/assets/certificates/protectSensitiveData.webp';
import setupApp from '#lib/assets/certificates/setupApp.webp';
import cloudSQL from '#lib/assets/certificates/cloudSQL.webp';
import cloudAPI from '#lib/assets/certificates/CloudAPI.webp';

export interface Certificate {
	name: string;
	photo?: string;
	url?: string;
	issuedAt: string;
	expiresAt?: string;
	credentialId?: string;
	tags: string[];
	issuer: string;
}

export const certificates: Certificate[] = [
	{
		name: 'Full Stack Open',
		photo: fullstackOpen,
		issuedAt: '2025',
		url: 'https://studies.cs.helsinki.fi/stats/api/certificate/fullstackopen/en/d1ec6e65b14800af851bfb62f6eb96f1',
		tags: ['Full-Stack Development', 'React', 'Node.js'],
		issuer: 'University of Helsinki'
	},
	{
		name: 'Intelligent by Design: Build an AI Agent',
		photo: completionAi,
		issuedAt: 'Jul 2026',
		issuer: 'IBM',
		tags: ['Artificial Intelligence', 'AI Agents']
	},
	{
		name: 'IT – AI Agent for Programming',
		url: 'https://certificate-and-transcript.s3.ap-southeast-1.amazonaws.com/documents/e3b5a8a2-e4f3-4fd9-9049-3207288420ca/1785206580376-d44cd122-ae33-4900-9061-fb56103a458e.pdf',
		photo: hacktiv8AiAgent,
		issuedAt: 'Jul 2026',
		credentialId: '02833/H8/CSR/ISUE/V/2026',
		issuer: 'IBM',
		tags: ['Artificial Intelligence', 'AI Agents', 'Programming']
	},
	{
		name: 'Industrial Cybersecurity Essentials',
		url: 'https://www.credly.com/badges/0431fd5c-1a9e-49ab-bd32-6034a33bb701/public_url',
		photo: cybersecurityEssentials,
		issuedAt: 'Mei 2026',
		issuer: 'Cisco',
		tags: ['Cybersecurity', 'Industrial Security']
	},
	{
		name: 'Build Infrastructure with Terraform on Google Cloud',
		url: 'https://www.credly.com/badges/a3066bc7-80b0-4915-97c5-fe0bf7fd8348/public_url',
		photo: terraform,
		issuedAt: 'Mar 2026',
		issuer: 'Google',
		tags: ['Google Cloud', 'Terraform', 'Infrastructure as Code']
	},
	{
		name: 'Protect Sensitive Data with Data Loss Prevention',
		url: 'https://www.credly.com/badges/4c61400f-bc2b-4de5-9e9b-e31450f1d4e2/public_url',
		photo: protectFromDataLoss,
		issuedAt: 'Mar 2026',
		issuer: 'Google',
		tags: ['Google Cloud', 'Data Security']
	},
	{
		name: 'Set Up an App Dev Environment on Google Cloud',
		photo: setupApp,
		url: 'https://www.credly.com/badges/75449f52-187e-4b57-83fd-1108d44acfd4/public_url',
		issuedAt: 'Mar 2026',
		issuer: 'Google',
		tags: ['Google Cloud', 'Cloud Development']
	},
	{
		name: 'Use APIs to Work with Cloud Storage',
		photo: cloudAPI,
		url: 'https://www.credly.com/badges/98c60cc5-8f8e-409c-aa98-f78cefa309f6/public_url',
		issuedAt: 'Mar 2026',
		issuer: 'Google',
		tags: ['Google Cloud', 'Cloud Storage', 'API']
	},
	{
		name: 'SOLUSI247 Certified Associate – Big Data Analyst',
		photo: bigData,
		url: 'https://www.linkedin.com/in/revananda-islami-pasha-367422350/overlay/Certifications/779092942/treasury/?profileId=ACoAAFegoX8B4HiMX44OuoeNvInIYP4QOa9lpWY',
		issuedAt: 'Feb 2026',
		expiresAt: 'Jan 2030',
		issuer: 'Dua Empat Tujuh, PT (SOLUSI247)',
		tags: ['Big Data', 'Data Analytics']
	},
	{
		name: 'Create and Manage Cloud SQL for PostgreSQL Instances',
		photo: cloudSQL,
		url: 'https://www.credly.com/earner/earned/badge/89487d41-328a-4d0a-845b-c06d0b0cd638',
		issuedAt: 'Sep 2025',
		issuer: 'Google',
		tags: ['Google Cloud', 'PostgreSQL', 'Database']
	},
	{
		name: 'Implement Load Balancing on Compute Engine',
		photo: loadBalancing,
		url: 'loadBalancing',
		issuedAt: 'Agu 2025',
		issuer: 'Google',
		tags: ['Google Cloud', 'Compute Engine', 'Networking']
	}
];
