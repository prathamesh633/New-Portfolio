// All site content lives here. Edit this file to update the site; components
// only decide how it looks.
//
// Text fields may contain simple inline HTML (<code>, <strong>). Anything still
// unknown is written as [ADD …] or [CONFIRM …]: it renders as a visible
// placeholder, and the CI content gate blocks a deploy until none are left.

export interface Person {
  name: string;
  title: string;
  location: string;
  tagline: string;
  intro: string;
  /** One-line summary for the résumé. */
  summary: string;
  email: string;
  linkedin: string;
  github: string;
  githubUser: string;
  availability: string;
  resumeFile: string;
  sourceRepo: string;
}

export interface Stat {
  /** A number counts up on scroll; a string (e.g. a placeholder) is shown as is. */
  value: number | string;
  suffix?: string;
  label: string;
}

export interface Role {
  company: string;
  monogram: string;
  role: string;
  start: string; // YYYY-MM
  end: string | null; // null = present
  location: string;
  summary: string;
  bullets: string[];
  tools: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  detail?: string;
  note?: string;
}

export interface Credential {
  name: string;
  issuer: string;
  year?: string;
  url?: string;
  note?: string;
}

export interface Skill {
  name: string;
  /** simple-icons slug; tools without one show `short` (or their initials) instead. */
  icon?: string;
  short?: string;
}

export interface SkillGroup {
  name: string;
  skills: Skill[];
}

export const categories = ['CI/CD', 'Kubernetes', 'IaC', 'Observability', 'Containers & scripting'] as const;
export type Category = (typeof categories)[number];

export interface Decision {
  title: string;
  body: string;
  tradeoff: string;
}

export interface CaseStudy {
  metaTitle: string;
  metaDescription: string;
  lede: string;
  role: string;
  when: string;
  context: string[];
  diagram: string;
  stack: [layer: string, tools: string][];
  decisions: Decision[];
  outcome: [measure: string, result: string][];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  impact: string;
  categories: Category[];
  tech: string[];
  repo?: string;
  demo?: string;
  featured?: boolean;
  /** Short facts shown in the card's expandable panel (projects without a case study). */
  highlights?: string[];
  caseStudy?: CaseStudy;
}

const gh = (repo: string) => `https://github.com/prathamesh633/${repo}`;

export const person: Person = {
  name: 'Prathamesh Bhujade',
  title: 'DevOps Engineer',
  location: 'Nagpur, Maharashtra, India',
  tagline: 'I build secure cloud platforms on Azure and AWS, and the CI/CD pipelines that ship to them.',
  intro:
    'DevOps engineer with hands-on experience across Azure and AWS: private AKS and Azure architectures, Helm, Kubernetes RBAC and SSO, and automated CI/CD with Bitbucket, GitHub Actions, GitLab and Docker.',
  summary:
    'DevOps engineer with hands-on experience in Azure and AWS, specialising in cloud infrastructure, containerisation, Kubernetes and CI/CD automation.',
  email: 'prathameshbhujade@outlook.com',
  linkedin: 'https://www.linkedin.com/in/prathamesh-bhujade/',
  github: 'https://github.com/prathamesh633',
  githubUser: 'prathamesh633',
  availability: 'Open to DevOps and platform roles',
  resumeFile: 'Prathamesh-Bhujade-Resume.pdf',
  sourceRepo: gh('New-Portfolio'),
};

export const experience: Role[] = [
  {
    company: 'Konverge AI',
    monogram: 'KA',
    role: 'Assistant Engineer – DevOps',
    start: '2025-12',
    end: null,
    location: 'Nagpur, Maharashtra',
    summary: 'Secure, private Azure and AKS infrastructure for AI workloads, plus CI/CD and production support across Azure and AWS.',
    bullets: [
      'Deployed a secure Azure architecture for an AI chatbot, integrating <strong>8+ Azure services</strong>, with private networking via Private Endpoints and Azure Key Vault.',
      'Built end-to-end CI/CD pipelines with Bitbucket and Docker, achieving <strong>99.9% production uptime</strong>, and integrated Black Duck SAST/SCA scanning.',
      'Contributed to the migration from Azure Container Apps to <strong>private AKS</strong>, deploying with Helm and designing PV/PVC storage on Azure Blob (NFS and SMB).',
      'Implemented SSO for Argo Workflows with Azure App Registration and Kubernetes RBAC (Service Accounts, ClusterRoles, RoleBindings) for Admin and Read-Only access.',
      'Maintained an internal employee portal on AWS with <strong>5+ deployments a month</strong>, and resolved <strong>10+ incidents</strong> across 2 environments.',
    ],
    tools: ['Azure', 'AKS', 'Helm', 'Bitbucket Pipelines', 'Docker', 'Key Vault', 'Black Duck', 'AWS', 'PostgreSQL'],
  },
  {
    company: 'BizTranSights Solutions LLP',
    monogram: 'BT',
    role: 'Cloud DevOps Engineer',
    start: '2025-09',
    end: '2025-11',
    location: 'Nagpur, Maharashtra',
    summary: 'Container setup, reverse proxy and AWS automation for a wellness application.',
    bullets: [
      'Set up multi-container orchestration with Docker Compose and custom Docker networks to isolate services.',
      'Configured an Nginx reverse proxy, improving application security and performance by <strong>~25%</strong>.',
      'Automated deletion of outdated backup schemas with Python and AWS Lambda, cutting storage costs by <strong>30%</strong>.',
      'Wrote Ansible playbooks and roles for reusable configuration of AWS services.',
    ],
    tools: ['Docker Compose', 'Nginx', 'AWS Lambda', 'Python', 'Ansible'],
  },
  {
    company: 'HisanLabs Pvt. Ltd.',
    monogram: 'HL',
    role: 'DevOps Engineer',
    start: '2024-09',
    end: '2025-06',
    location: 'Pune, Maharashtra',
    summary: 'CI/CD and containers for a real-estate CRM built from 35 microservices.',
    bullets: [
      'Designed Jenkins pipelines for build, test and deploy, reducing release cycles by <strong>50%</strong>.',
      'Containerised <strong>35 microservices</strong> with Docker and cut image sizes by <strong>50%</strong>, managing private registries.',
      'Automated CI/CD and cloud infrastructure, reducing manual setup time by <strong>60%</strong> and deployment failures by <strong>60%</strong>.',
      'Built multi-branch pipelines triggered by GitHub webhooks, removing manual build triggers entirely.',
    ],
    tools: ['Jenkins', 'Docker', 'GitHub', 'Microservices'],
  },
];

export const education: Education[] = [
  {
    degree: 'Bachelor of Engineering, Electronics & Communication Engineering',
    school: 'D. Y. College of Engineering, Pune',
    period: '2020 – 2024',
  },
];

export const credentials: Credential[] = [
  {
    name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    url: 'https://learn.microsoft.com/api/credentials/share/en-us/PrathameshBhujade-0460/A2609E0C158ABD08?sharingId=DE8C9C33279DCD28',
  },
];

export const about = {
  paragraphs: [
    'I studied Electronics and Communication Engineering at D. Y. College of Engineering, Pune, and have worked in DevOps since 2024, across a product startup, a consultancy and now an AI company.',
    'Most of my work is on Azure and AWS: private networking, AKS with Helm, Kubernetes RBAC and SSO, and CI/CD pipelines in Bitbucket, GitHub Actions, GitLab and Jenkins.',
    'I care about deployment environments that are reliable, secure by default and easy to troubleshoot in production.',
  ],
  snapshot: [
    ['Based in', 'Nagpur, India'],
    ['Now', 'Assistant Engineer – DevOps, Konverge AI'],
    ['Focus', 'Azure, AWS, Kubernetes, CI/CD'],
    ['Certified', 'Azure Fundamentals (AZ-900)'],
    ['Education', 'B.E. Electronics & Communication, 2024'],
  ] as [string, string][],
};

export const skills: SkillGroup[] = [
  {
    name: 'Cloud',
    skills: [
      { name: 'AWS', short: 'AWS' },
      { name: 'Azure', short: 'AZ' },
      { name: 'AKS', short: 'AKS' },
      { name: 'Lambda', short: 'λ' },
      { name: 'CloudFront', short: 'CF' },
    ],
  },
  {
    name: 'Containers & orchestration',
    skills: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Kubernetes', icon: 'kubernetes' },
      { name: 'Helm', icon: 'helm' },
      { name: 'Docker Swarm', short: 'SW' },
    ],
  },
  {
    name: 'IaC & config management',
    skills: [
      { name: 'Terraform', icon: 'terraform' },
      { name: 'Ansible', icon: 'ansible' },
    ],
  },
  {
    name: 'CI/CD',
    skills: [
      { name: 'Jenkins', icon: 'jenkins' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'GitLab CI/CD', icon: 'gitlab' },
      { name: 'Bitbucket Pipelines', icon: 'bitbucket' },
      { name: 'ArgoCD', icon: 'argo' },
    ],
  },
  {
    name: 'Monitoring & logging',
    skills: [
      { name: 'Prometheus', icon: 'prometheus' },
      { name: 'Grafana', icon: 'grafana' },
      { name: 'ELK Stack', icon: 'elasticstack' },
      { name: 'CloudWatch', short: 'CW' },
    ],
  },
  {
    name: 'Networking & security',
    skills: [
      { name: 'Load balancers (ALB, NLB)', short: 'LB' },
      { name: 'WAF', short: 'WAF' },
      { name: 'DNS, TCP/IP, VPN', short: 'NET' },
      { name: 'Black Duck', short: 'BD' },
      { name: 'Trivy', icon: 'trivy' },
      { name: 'SonarQube', icon: 'sonarqubeserver' },
    ],
  },
  {
    name: 'Scripting',
    skills: [
      { name: 'Bash', icon: 'gnubash' },
      { name: 'Python', icon: 'python' },
      { name: 'PowerShell', short: 'PS' },
    ],
  },
  {
    name: 'Version control',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'GitLab', icon: 'gitlab' },
      { name: 'Bitbucket', icon: 'bitbucket' },
    ],
  },
  {
    name: 'Operating systems',
    skills: [
      { name: 'Linux', icon: 'linux' },
      { name: 'Ubuntu', icon: 'ubuntu' },
      { name: 'CentOS', icon: 'centos' },
      { name: 'Debian', icon: 'debian' },
      { name: 'Windows', short: 'WIN' },
    ],
  },
];

export const CONFIRM_DECISIONS = "[CONFIRM: rewrite each decision in your own words, and add anything you'd do differently]";

export const projects: Project[] = [
  {
    slug: 'eks-gitops',
    featured: true,
    title: 'Student management platform on EKS with ArgoCD',
    summary:
      'Java/Tomcat app containerised with Docker, deployed to AWS EKS and kept in sync with Git by ArgoCD. Cluster infrastructure defined in Terraform.',
    impact: '[ADD REAL METRIC: e.g. merge-to-live time or rollback time]',
    categories: ['Kubernetes', 'CI/CD', 'IaC'],
    tech: ['EKS', 'ArgoCD', 'Terraform', 'Docker', 'Tomcat'],
    repo: gh('student-management-app'),
    caseStudy: {
      metaTitle: 'Case study: EKS + ArgoCD GitOps',
      metaDescription:
        'Case study: a Java/Tomcat app on AWS EKS with GitOps releases through ArgoCD and infrastructure in Terraform.',
      lede: "A Java/Tomcat record-management app, containerised with Docker and deployed to AWS EKS, where ArgoCD keeps the cluster in sync with what's in Git.",
      role: '[ADD: solo / team, your part]',
      when: '[ADD: month + year]',
      context: [
        'This project runs a Java/Tomcat web application on managed Kubernetes, with releases driven from Git rather than manual <code>kubectl</code> commands, and rolled out without downtime.',
        '[ADD PROBLEM & CONTEXT: who this was for, what was hard or broken before, and your constraints (time, budget, team size)]',
      ],
      diagram: 'eks-gitops',
      stack: [
        ['Cloud', 'AWS: EKS, VPC, IAM'],
        ['Infrastructure as code', 'Terraform'],
        ['Application runtime', 'Java on Apache Tomcat, packaged with Docker (Maven build stage)'],
        ['Delivery', 'ArgoCD (GitOps) · CI tool [CONFIRM]'],
        ['Registry', '[CONFIRM: ECR or Docker Hub]'],
      ],
      decisions: [
        {
          title: 'Deploy with GitOps (ArgoCD) instead of pushing from CI',
          body: 'The cluster pulls its desired state from Git, so CI never holds cluster credentials, and every release is a reviewed commit that can be reverted.',
          tradeoff:
            'One more component to run, upgrade and secure, and a release is no longer a single pipeline log you can follow from start to finish.',
        },
        {
          title: 'Use managed Kubernetes (EKS)',
          body: 'AWS runs and patches a highly available control plane, leaving the work on workloads and node groups.',
          tradeoff: "A fixed hourly cost for the control plane, and Kubernetes version upgrades follow AWS's support calendar.",
        },
        {
          title: 'Rolling updates for zero-downtime releases',
          body: "New Tomcat pods must pass their readiness checks before old ones are removed, so users don't see a gap during a release.",
          tradeoff:
            'Old and new versions serve traffic side by side for a short time, so schema and API changes have to be backwards compatible.',
        },
        {
          title: 'Define the infrastructure in Terraform',
          body: 'The VPC and cluster can be recreated, reviewed in pull requests and torn down to save cost.',
          tradeoff: 'State must be stored and locked safely, and any change made by hand in the console becomes drift.',
        },
      ],
      outcome: [
        ['Release process', 'Merge to Git, then ArgoCD syncs; no manual <code>kubectl</code>'],
        ['Availability', '99.9% uptime [CONFIRM: over what period and how it was measured, or remove]'],
        ['Deploy time', '[ADD REAL METRIC: merge-to-live time]'],
        ['Rollback', '[ADD REAL METRIC: time to roll back with a git revert]'],
        ['Cost', '[ADD: monthly AWS cost, or how you kept it down]'],
      ],
    },
  },
  {
    slug: 'reddit-k8s',
    featured: true,
    title: 'Reddit clone on Kubernetes',
    summary:
      'Next.js app on a multi-node EKS cluster provisioned with Terraform, with Helm charts, TLS-terminating Ingress, horizontal pod autoscaling and a GitHub Actions pipeline.',
    impact: '[ADD REAL METRIC: e.g. replicas scaled under load, or push-to-deployed time]',
    categories: ['Kubernetes', 'CI/CD', 'IaC'],
    tech: ['Kubernetes', 'EKS', 'Terraform', 'Helm', 'HPA', 'GitHub Actions'],
    repo: gh('reddit-clone-k8s'),
    caseStudy: {
      metaTitle: 'Case study: Reddit clone on Kubernetes',
      metaDescription:
        'Case study: a Reddit clone on a multi-node Kubernetes cluster with Helm, TLS-terminating Ingress, autoscaling and a GitHub Actions pipeline.',
      lede: 'A Reddit-style web app on a multi-node Kubernetes cluster, packaged as a Helm chart, exposed through a TLS-terminating Ingress, scaled by a Horizontal Pod Autoscaler and released by GitHub Actions.',
      role: '[ADD: solo / team, your part]',
      when: '[ADD: month + year]',
      context: [
        'The aim was to run a full-stack web app the way production services run on Kubernetes: packaged and versioned, reachable over HTTPS, and able to scale with load without manual changes.',
        'The cluster ran on AWS EKS in <code>ap-south-1</code>, created with Terraform (state in an S3 backend) on <code>t2.medium</code> worker nodes. [ADD: why you built it, and your constraints]',
      ],
      diagram: 'reddit-k8s',
      stack: [
        ['Orchestration', 'Kubernetes on AWS EKS, provisioned with Terraform'],
        ['Packaging', 'Docker images, Helm chart [CONFIRM: the repo has plain YAML manifests]'],
        ['Traffic', 'LoadBalancer Service and Ingress [CONFIRM: TLS setup]'],
        ['Scaling', 'Horizontal Pod Autoscaler [CONFIRM: not in the repo yet]'],
        ['CI/CD', 'GitHub Actions [CONFIRM: no workflow in the repo yet]'],
      ],
      decisions: [
        {
          title: 'Package the app as a Helm chart',
          body: 'One chart describes every Kubernetes object, values change per environment, and each release is versioned, so <code>helm rollback</code> undoes a bad deploy.',
          tradeoff: 'Templates add a layer of indirection; you debug the rendered YAML, not the files you wrote.',
        },
        {
          title: 'Terminate TLS at the Ingress',
          body: 'Certificates and routing rules live in one place, and the pods serve plain HTTP inside the cluster.',
          tradeoff: 'Traffic between the Ingress and the pods is unencrypted unless you add mTLS or a service mesh.',
        },
        {
          title: 'Scale with a Horizontal Pod Autoscaler',
          body: 'Replica count follows load instead of being sized for the peak all the time.',
          tradeoff:
            'It only works with accurate resource requests and a metrics source, and it reacts after a spike starts, not before.',
        },
      ],
      outcome: [
        ['Release process', 'Push to GitHub, then Actions builds and deploys the chart'],
        ['Scaling', '[ADD REAL METRIC: min/max replicas, and load handled, e.g. from a load test]'],
        ['Health checks', 'Sub-second health checks [CONFIRM: probe settings, or remove]'],
        ['Pipeline duration', '[ADD REAL METRIC: push-to-deployed time]'],
      ],
    },
  },
  {
    slug: 'flask-observability',
    featured: true,
    title: 'Flask service with Prometheus metrics',
    summary:
      'Python service with a multi-stage Alpine image, health-check probes and Prometheus instrumentation for real-time monitoring.',
    impact: 'Container image under 85&nbsp;MB',
    categories: ['Observability', 'Containers & scripting'],
    tech: ['Python', 'Flask', 'Docker', 'Prometheus', 'AWS'],
    repo: gh('python-flask-web'),
    caseStudy: {
      metaTitle: 'Case study: Flask service with Prometheus',
      metaDescription:
        'Case study: a Python Flask service with a multi-stage Alpine Docker image under 85 MB, health-check probes and Prometheus instrumentation.',
      lede: 'A Python Flask web service built for operability: a small multi-stage image, health-check endpoints for probes, and Prometheus instrumentation for real-time monitoring.',
      role: '[ADD: solo / team, your part]',
      when: '[ADD: month + year]',
      context: [
        "The focus here was the operational side of a small service: a reproducible, minimal container image and enough telemetry to know whether it's healthy without logging in to the host.",
        '[ADD PROBLEM & CONTEXT: what the service does, who used it, and what prompted the work] [CONFIRM: repo link, python-flask-web was matched by name]',
      ],
      diagram: 'flask-observability',
      stack: [
        ['Application', 'Python, Flask'],
        ['Container', 'Docker multi-stage build on Alpine'],
        ['Monitoring', 'Prometheus'],
        ['Hosting', 'AWS [CONFIRM: EC2, ECS or other]'],
      ],
      decisions: [
        {
          title: 'Multi-stage build on an Alpine base',
          body: 'Compilers and build dependencies stay in the builder stage. The final image only carries the runtime and the app, which means faster pulls and a smaller attack surface.',
          tradeoff:
            'Alpine uses musl instead of glibc, so some Python packages have to compile from source, which makes builds slower.',
        },
        {
          title: 'Pull-based metrics with Prometheus',
          body: 'The app only exposes an endpoint; Prometheus decides when to scrape it, and a failed scrape is itself a signal that the service is down.',
          tradeoff: 'Prometheus must be able to reach the app over the network, and short-lived jobs need a push gateway instead.',
        },
        {
          title: 'Dedicated health-check endpoints',
          body: 'Probes check that the app can actually serve requests, not just that the process is running.',
          tradeoff:
            'A check that is too deep (for example, one that fails when a dependency is slow) can restart healthy containers and make an outage worse.',
        },
      ],
      outcome: [
        ['Image size', 'Under 85 MB [ADD REAL METRIC: size before the multi-stage build, for comparison]'],
        ['Build time', '[ADD REAL METRIC]'],
        ['Metrics', '[ADD: which metrics and alerts you set up]'],
      ],
    },
  },
  {
    slug: 'notes-nginx',
    title: 'Notes app behind an Nginx reverse proxy',
    summary:
      'React frontend and Django REST API behind Nginx, with MySQL, run as one Docker Compose stack with health checks.',
    impact: 'Whole stack starts with one command',
    categories: ['Containers & scripting'],
    tech: ['Nginx', 'Django', 'Gunicorn', 'MySQL', 'Docker Compose'],
    repo: gh('django-notes-app'),
    caseStudy: {
      metaTitle: 'Case study: Notes app behind Nginx',
      metaDescription:
        'Case study: a React and Django REST notes app with MySQL behind an Nginx reverse proxy, run with Docker Compose.',
      lede: 'A multi-container app, with a React frontend and a Django REST backend, behind an Nginx reverse proxy. The whole stack starts with Docker Compose.',
      role: '[ADD: solo / team, your part]',
      when: '[ADD: month + year]',
      context: [
        'A frontend and an API need to be served together from one origin, with the database and app server only reachable inside the stack.',
        'The Compose stack runs three containers, Nginx, Django under Gunicorn, and MySQL, with health checks so Django waits for the database. [ADD: who it was for, where it was hosted, and what you wanted to learn]',
      ],
      diagram: 'notes-nginx',
      stack: [
        ['Frontend', 'React single-page app'],
        ['Backend', 'Django REST API on Gunicorn'],
        ['Database', 'MySQL'],
        ['Edge', 'Nginx reverse proxy [CONFIRM: TLS, caching and rate limiting are not in the repo config yet]'],
        ['Runtime', 'Docker Compose'],
      ],
      decisions: [
        {
          title: 'Nginx as the single entry point',
          body: 'The frontend and API share one origin, so the browser needs no CORS rules, and only Nginx is published to the host.',
          tradeoff: 'On a single host, Nginx is a single point of failure for the whole app.',
        },
        {
          title: 'Docker Compose rather than Kubernetes',
          body: 'For a single-host app, Compose gives a reproducible multi-container environment with one command and very little to operate.',
          tradeoff: 'No self-healing across machines and no rolling updates; a redeploy briefly interrupts the service.',
        },
        {
          title: 'Health checks gate start-up order',
          body: 'Django only starts once MySQL answers, and Compose restarts a container whose health check fails.',
          tradeoff: 'Health checks add start-up delay, and a check that is too strict can keep a healthy container restarting.',
        },
      ],
      outcome: [
        ['Setup', 'Whole stack starts with <code>docker compose up</code>'],
        ['Performance', '[ADD REAL METRIC: e.g. response time]'],
        ['Reliability', '[ADD: what the health checks caught, or uptime while it ran]'],
      ],
    },
  },
  {
    slug: 'devsecops-expense-tracker',
    title: 'DevSecOps pipeline for an expense tracker',
    summary:
      'React and Flask app wrapped in a security-first delivery pipeline: Terraform for AWS/Azure, Kubernetes manifests with network policies, and scanning at every stage.',
    impact: '9 GitHub Actions workflows: SAST, SCA, IaC and image scanning before deploy',
    categories: ['CI/CD', 'Kubernetes', 'IaC'],
    tech: ['GitHub Actions', 'SonarQube', 'Snyk', 'Checkov', 'tfsec', 'Trivy', 'Kubernetes', 'Terraform'],
    repo: gh('DevSecOps_Capstone_Project'),
    highlights: [
      'SonarQube (SAST), Snyk (SCA), Checkov and tfsec (IaC), Trivy (images and manifests), plus CodeQL and dependency checks.',
      'Separate workflows to deploy and destroy the infrastructure.',
      'Kubernetes namespace, network policies, and PostgreSQL on a persistent volume.',
    ],
  },
  {
    slug: 'elk-on-eks',
    title: 'Flask app with an ELK logging stack on EKS',
    summary:
      'Terraform provisions an EKS cluster across 3 availability zones; Filebeat ships every container log through Logstash into Elasticsearch, viewed in Kibana.',
    impact: 'Logs from every node searchable in Kibana, with Elasticsearch on a 10 GiB EBS volume',
    categories: ['Observability', 'Kubernetes', 'IaC'],
    tech: ['EKS', 'Terraform', 'Elasticsearch', 'Logstash', 'Kibana', 'Filebeat'],
    repo: gh('Monitoring_Capstone_Project'),
    highlights: [
      'VPC with public and private subnets across 3 AZs; managed node group on t3.medium in private subnets.',
      'AWS Load Balancer Controller (Helm) provisions Network Load Balancers for the app and Kibana.',
      'Filebeat as a DaemonSet; Elasticsearch as a StatefulSet with the EBS CSI driver.',
    ],
  },
  {
    slug: 'secure-ai-chat',
    title: 'Secure AI chat app on AWS EKS',
    summary:
      'A chat app backed by Azure OpenAI, deployed to private EKS subnets behind CloudFront and AWS WAF, with OIDC sign-in at the ingress.',
    impact: 'No public SSH or EKS endpoint: admin access only through an SSM bastion',
    categories: ['Kubernetes'],
    tech: ['EKS', 'CloudFront', 'AWS WAF', 'Okta OIDC', 'Flask', 'Nginx'],
    repo: gh('Secure-AI-Chat-Application-AWS-Production-Deployment-'),
    highlights: [
      'Requests are authenticated with Okta/Auth0 at the ingress, before reaching the compute layer.',
      'Backend reachable only inside the cluster through a ClusterIP service.',
      'Deployment scripts for the cluster, Lambda, WAF and CloudFront.',
    ],
  },
  {
    slug: 'azure-openai-pipeline',
    title: 'Azure OpenAI deployment pipeline',
    summary:
      'GitHub Actions pipelines that create and delete Azure OpenAI model and AI Search deployments from per-environment config files.',
    impact: 'No stored cloud secrets: GitHub OIDC to Azure across dev, UAT and prod',
    categories: ['CI/CD'],
    tech: ['GitHub Actions', 'Azure', 'OIDC', 'YAML'],
    repo: gh('Automatic-Model-Deploy-Azure'),
    highlights: [
      'One config file per environment (dev, UAT, prod) drives each deployment.',
      'Two pipelines: Azure OpenAI models and Azure AI Search.',
    ],
  },
  {
    slug: 'aws-terraform-modules',
    title: 'AWS infrastructure as Terraform modules',
    summary: 'Reusable Terraform modules for a full AWS environment, composed from one root configuration.',
    impact: '9 modules: VPC, EKS, ECR, EC2, IAM, S3, security groups, CloudWatch dashboards, SageMaker',
    categories: ['IaC'],
    tech: ['Terraform', 'AWS', 'EKS', 'VPC', 'IAM'],
    repo: gh('KAI-IaC_AWS_terraform'),
  },
  {
    slug: 'azure-terraform',
    title: 'Azure infrastructure mirroring the AWS design',
    summary:
      'Terraform for the same platform on Azure, with each AWS service mapped to its Azure equivalent: VNet, VM, AKS, ACR, Blob storage, Key Vault and an ML workspace.',
    impact: 'Same architecture on two clouds, module for module',
    categories: ['IaC'],
    tech: ['Terraform', 'Azure', 'AKS', 'ACR', 'Key Vault'],
    repo: gh('KAI-IaC_Azure_terraform'),
  },
  {
    slug: 'three-tier-infra',
    title: 'Three-tier AWS infrastructure',
    summary: 'Terraform modules for a three-tier layout on AWS: EKS for the app tier, RDS for data and S3 for storage.',
    impact: '[ADD REAL METRIC or what you changed in this fork]',
    categories: ['IaC'],
    tech: ['Terraform', 'EKS', 'RDS', 'S3'],
    repo: gh('three-tier-infra'),
  },
  {
    slug: 'gitops-capstone',
    title: 'Flask web app with a CI workflow',
    summary: 'Containerised Flask app with tests, a health-check endpoint and a GitHub Actions CI workflow.',
    impact: '[ADD REAL METRIC: e.g. what the workflow checks and how long it takes]',
    categories: ['CI/CD'],
    tech: ['Python', 'Flask', 'Docker', 'GitHub Actions'],
    repo: gh('GitOps_Capstone_Project'),
  },
  {
    slug: 'nodejs-microservices',
    title: 'Node.js microservices with Docker Compose',
    summary: 'TypeScript microservices sharing a Redis instance, each in its own container, run together with Docker Compose.',
    impact: 'Whole service mesh starts with <code>docker-compose up</code>',
    categories: ['Containers & scripting'],
    tech: ['Node.js', 'TypeScript', 'Redis', 'Docker Compose'],
    repo: gh('nodejs-microservices'),
  },
  {
    slug: 'bash-scripts',
    title: 'Bash automation scripts',
    summary: 'Shell scripts for everyday Linux administration: creating users, backing up files and checking files for errors.',
    impact: '[ADD: where you used these, and what they saved]',
    categories: ['Containers & scripting'],
    tech: ['Bash', 'Linux'],
    repo: gh('Bash-Scripts'),
  },
];
