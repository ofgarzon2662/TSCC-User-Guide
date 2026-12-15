# Four-document content map

Review draft based on site revision `1ab4bae`. Canonical paths below are relative to `/TSCC-User-Guide/`. Source line ranges partition the current MDX documents. Each range carries its paragraphs, warnings, links, examples, and assets together. Front matter and imports are included for reconciliation only.

## Proposed outline

- **Core guide** — The introduction precedes ten topics. This map groups them editorially under **Get started** (system, sign-in, storage, software) and **Use the cluster** (allocations, job submission, Slurm, account, Open OnDemand, citations). The sidebar lists the ten article topics directly.
- **TSCC Condo** — Program overview, resources and fees, indirect costs, warranty, time-sharing, and joining.
- **TSCC Hotel** — Program overview, compute resources, indirect costs, and joining.
- **TSCC NIST 800-171 Compliant Environment** — Audience, access request, usage models, rates, indirect costs, onboarding, and questions.

Keep core instructions for sign-in and job submission under their tasks, including Hotel and Condo examples. Companion documents own their program descriptions. Present program links outside the core page outline.

## Reading the map

The parent column names the proposed immediate owner. Range boundaries follow source headings, while the proposed nesting reflects the material. An overview repeating the topic title can introduce the topic without a second visible heading. Preserve its fragment as an alias. Convert formula or note headings into content where indicated, keeping the old address beside that passage. Validate heading labels and nesting with the content owner before applying changes.

The old URLs below identify references to update before retirement. All published links use the new base. Each old topic route under `/tscc-docs/` maps to the indicated destination. For each heading the table gives the existing continuous-guide fragment to retain. A bare heading slug on its old topic route resolves through the baseline redirect table. The alias list below each table includes the remaining non-heading targets. Preserve these at their corresponding source blocks, including when an alias precedes the following heading.

## Introduction

[docs/index.mdx](../../docs/index.mdx) lines 1–19 → core guide root, including the title anchor `#guide-title` and common task links.

## System and available nodes

Source [docs/system.mdx](../../docs/system.mdx). Old topic `/system/` → `#system`. Preserve the former root bookmark `#system` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–11 | Introduction and source setup | System and available nodes | `#system` |
| 12–17 | Technical Summary | System and available nodes | `#guide-system-technical-summary` |
| 18–19 | System Information | System and available nodes | `#guide-system-system-information` |
| 20–29 | Hardware Specifications | System Information | `#guide-system-hardware-specifications` |
| 30–44 | Available Nodes at TSCC | System and available nodes | `#guide-system-available-nodes-at-tscc` |

Additional former topic fragments and their canonical fragments: `#narrow-wysiwyg-1`, `#narrow-wysiwyg-2`.

## Get access and sign in

Source [docs/access.mdx](../../docs/access.mdx). Old topic `/access/` → `#access`. Preserve the former root bookmark `#access` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–15 | Introduction and source setup | Get access and sign in | `#access` |
| Group | Access policies | Get access and sign in | `#guide-access-policies` |
| 16–19 | Acceptable Use Policy | Access policies | `#guide-access-acceptable-use-policy` |
| 20–31 | Acceptable Use Policy for CUI/CAD / NIST 800-171–Compliant Operations: | Access policies | `#guide-access-acceptable-use-policy-for-cuicad--nist-800-171compliant-operations` |
| Group | Account options | Get access and sign in | `#guide-access-account-options` |
| 32–41 | Getting a trial account: | Account options | `#guide-access-getting-a-trial-account` |
| 42–45 | Joining the Condo Program | Account options | `#guide-access-joining-the-condo-program` |
| 46–49 | Joining the Hotel Program | Account options | `#guide-access-joining-the-hotel-program` |
| Group | Sign-in methods | Get access and sign in | `#guide-access-sign-in-methods` |
| 50–67 | Logging In for general use | Sign-in methods | `#guide-access-logging-in-for-general-use` |
| 68–71 | Logging in to the CUI/NIST SP 800-171 compliant environment | Sign-in methods | `#guide-access-logging-in-to-the-cuinist-sp-800-171-compliant-environment` |
| 72–77 | Set up multiplexing for TSCC Host | Get access and sign in | `#guide-access-set-up-multiplexing-for-tscc-host` |
| 78–91 | Linux or Mac: | Set up multiplexing for TSCC Host | `#guide-access-linux-or-mac` |
| 92–106 | Windows: | Set up multiplexing for TSCC Host | `#guide-access-windows` |

Additional former topic fragments and their canonical fragments: `#narrow-wysiwyg-3`.

## Storage and data transfer

Source [docs/storage.mdx](../../docs/storage.mdx). Old topic `/storage/` → `#storage`. Preserve the former root bookmark `#storage` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–7 | Introduction and source setup | Storage and data transfer | `#storage` |
| 8–9 | TSCC File System | Storage and data transfer | `#guide-storage-tscc-file-system` |
| 10–13 | Home File System Overview | TSCC File System | `#guide-storage-home-file-system-overview` |
| 14–17 | Location and Environment Variable | Home File System Overview | `#guide-storage-location-and-environment-variable` |
| 18–21 | Storage Limitations and Quota | Home File System Overview | `#guide-storage-storage-limitations-and-quota` |
| 22–25 | What to Store in the Home Directory | Home File System Overview | `#guide-storage-what-to-store-in-the-home-directory` |
| 26–29 | What Not to Do | Home File System Overview | `#guide-storage-what-not-to-do` |
| 30–39 | Parallel Lustre File System | TSCC File System | `#guide-storage-parallel-lustre-file-system` |
| 40–45 | Project Storage and Local Scratch | TSCC File System | `#guide-storage-project-storage-and-local-scratch` |
| 46–59 | Node Local NVMe-based Scratch File System | TSCC File System | `#guide-storage-node-local-nvme-based-scratch-file-system` |
| 60–66 | Data Transfer from/to External Sources | TSCC File System | `#guide-storage-data-transfer-fromto-external-sources` |

Additional former topic fragments and their canonical fragments: `#narrow-wysiwyg-4`.

## Software and containers

Source [docs/software.mdx](../../docs/software.mdx). Old topic `/software/` → `#software`. Preserve the former root bookmark `#software` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–7 | Introduction and source setup | Software and containers | `#software` |
| 8–9 | TSCC Software | Software and containers | `#guide-software-tscc-software` |
| 10–15 | Installed and Supported Software | TSCC Software | `#guide-software-installed-and-supported-software` |
| 16–27 | Singularity | TSCC Software | `#guide-software-singularity` |
| 28–31 | Requesting Additional Software | TSCC Software | `#guide-software-requesting-additional-software` |
| 32–35 | Environment Modules | TSCC Software | `#guide-software-environment-modules` |
| 36–37 | Default Modules | Environment Modules | `#guide-software-default-modules` |
| 38–41 | Upgraded Software Stack | Default Modules | `#guide-software-upgraded-software-stack` |
| 42–55 | Upgraded environment modules | Environment Modules | `#guide-software-upgraded-environment-modules` |
| 56–63 | Useful Modules Commands | Environment Modules | `#guide-software-useful-modules-commands` |
| 64–67 | Loading and unloading modules | Environment Modules | `#guide-software-loading-and-unloading-modules` |
| 68–73 | Searching for a particular package | Environment Modules | `#guide-software-searching-for-a-particular-package` |
| 74–81 | Compiling Codes | TSCC Software | `#guide-software-compiling-codes` |
| 82–99 | Using the Intel Compilers | Compiling Codes | `#guide-software-using-the-intel-compilers` |
| 100–113 | Using the PGI Compilers | Compiling Codes | `#guide-software-using-the-pgi-compilers` |
| 114–125 | Using the GNU Compiler | Compiling Codes | `#guide-software-using-the-gnu-compiler` |
| 126–130 | Notes and Hints | TSCC Software | `#guide-software-notes-and-hints` |

Additional former topic fragments and their canonical fragments: `#narrow-wysiwyg-5`.

## Allocations and job charging

Source [docs/allocations.mdx](../../docs/allocations.mdx). Old topic `/jobs/allocations/` → `#allocations`. Preserve the former root bookmark `#allocations` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–9 | Introduction and source setup | Allocations and job charging | `#allocations` |
| 10–15 | Running Jobs | Allocations and job charging | `#guide-allocations-running-jobs` |
| 16–21 | Allocations | Running Jobs | `#guide-allocations-allocations` |
| 22–29 | Hotel Allocation | Allocations | `#guide-allocations-hotel-allocation` |
| 30–63 | Condo Allocation | Allocations | `#guide-allocations-condo-allocation` |
| 64–87 | Checking available allocations | Allocations | `#guide-allocations-checking-available-allocations` |
| 88–121 | Partitions | Running Jobs | `#guide-allocations-partitions` |
| 122–131 | Quality of Service (QOS): | Running Jobs | `#guide-allocations-quality-of-service-qos` |
| 132–147 | How to Specify Partitions and QOS in your Job Script | Running Jobs | `#guide-allocations-how-to-specify-partitions-and-qos-in-your-job-script` |
| 148–153 | CPU nodes | Running Jobs | `#guide-allocations-cpu-nodes` |
| 154–159 | GPU nodes | Running Jobs | `#guide-allocations-gpu-nodes` |
| 160–173 | Job Charging in Condo | Running Jobs | `#guide-allocations-job-charging-in-condo` |
| 174–187 | Calculation | Job Charging in Condo | `#guide-allocations-calculation` |
| 188–191 | Result | Job Charging in Condo | `#guide-allocations-result` |
| 192–195 | Job Charging in Hotel | Running Jobs | `#guide-allocations-job-charging-in-hotel` |
| 196–203 | (Total # cores/job + (.2 * Total memory requested/job) + (Total #GPU/job * 30)) * Job runtime (in seconds)/60 | Job Charging in Hotel (formula in body) | `#guide-allocations-total--coresjob--2--total-memory-requestedjob--total-gpujob--30--job-runtime-in-seconds60` |
| 204–224 | Calculation | Job Charging in Hotel | `#guide-allocations-calculation-1` |

Additional former topic fragments and their canonical fragments: `#narrow-wysiwyg-6`, `#cwos` → `#guide-allocations-cwos`.

## Submit and monitor jobs

Source [docs/submit-jobs.mdx](../../docs/submit-jobs.mdx). Old topic `/jobs/submit/` → `#submit-jobs`. Preserve the former root bookmark `#submit-jobs` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–5 | Introduction and source setup | Submit and monitor jobs | `#submit-jobs` |
| 6–9 | Running Jobs in TSCC | Submit and monitor jobs | `#guide-submit-jobs-running-jobs-in-tscc` |
| 10–65 | Slurm Job Partition | Running Jobs in TSCC | `#guide-submit-jobs-slurm-job-partition` |
| 66–81 | SLURM Job Quality of Service (QOS) | Running Jobs in TSCC | `#guide-submit-jobs-slurm-job-quality-of-service-qos` |
| 82–113 | Checking available Quality of Service | SLURM Job Quality of Service (QOS) | `#guide-submit-jobs-checking-available-quality-of-service` |
| 114–117 | Hotel QOS configuration | SLURM Job Quality of Service (QOS) | `#guide-submit-jobs-hotel-qos-configuration` |
| 118–123 | Condo QOS configuration | SLURM Job Quality of Service (QOS) | `#guide-submit-jobs-condo-qos-configuration` |
| 124–129 | hcq, hcp and hca QOS configuration | SLURM Job Quality of Service (QOS) | `#guide-submit-jobs-hcq-hcp-and-hca-qos-configuration` |
| 130–137 | Multi-Category Security (MCS) labelling | SLURM Job Quality of Service (QOS) | `#guide-submit-jobs-multi-category-security-mcs-labelling` |
| 138–177 | Using srun for interactive Job submission | Running Jobs in TSCC | `#guide-submit-jobs-using-srun-for-interactive-job-submission` |
| 178–221 | Example: Requesting a Compute Node | Using srun for interactive Job submission | `#guide-submit-jobs-example-requesting-a-compute-node` |
| 222–225 | GPU Jobs | Using srun for interactive Job submission | `#guide-submit-jobs-gpu-jobs` |
| 226–239 | Submitting Batch Jobs Using sbatch | Running Jobs in TSCC | `#guide-submit-jobs-submitting-batch-jobs-using-sbatch` |
| 240–241 | Examples | Submitting Batch Jobs Using sbatch | `#guide-submit-jobs-examples` |
| 242–247 | Example 1: Submitting to 'hotel' Partition | Examples | `#guide-submit-jobs-example-1-submitting-to-hotel-partition` |
| 248–257 | Example 2: Submitting to ‘hotel-gpu’ Partition | Examples | `#guide-submit-jobs-example-2-submitting-to-hotel-gpu-partition` |
| 258–265 | Example 3: OpenMP Job | Examples | `#guide-submit-jobs-example-3-openmp-job` |
| 266–269 | Breakdown of the Script | Example 3: OpenMP Job | `#guide-submit-jobs-breakdown-of-the-script` |
| 270–279 | Example 4: GPU Job | Examples | `#guide-submit-jobs-example-4-gpu-job` |
| 280–291 | Example Application Scripts: | Examples | `#guide-submit-jobs-example-application-scripts` |
| 292–299 | Important Note on submitting jobs | Running Jobs in TSCC | `#guide-submit-jobs-important-note-on-submitting-jobs` |
| 300–377 | Checking Job Status | Running Jobs in TSCC | `#guide-submit-jobs-checking-job-status` |
| 378–383 | Canceling Jobs | Checking Job Status | `#guide-submit-jobs-canceling-jobs` |
| 384–387 | Information on the Partitions | Checking Job Status | `#guide-submit-jobs-information-on-the-partitions` |
| 388–498 | Checking Available Allocation | Checking Job Status | `#guide-submit-jobs-checking-available-allocation` |

Additional former topic fragments and their canonical fragments: none.

## Common Slurm commands

Source [docs/slurm.mdx](../../docs/slurm.mdx). Old topic `/jobs/slurm/` → `#slurm`. Preserve the former root bookmark `#slurm` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–7 | Introduction and source setup | Common Slurm commands | `#slurm` |
| 8–15 | Common Commands in Slurm | Common Slurm commands | `#guide-slurm-common-commands-in-slurm` |
| 16–36 | TSCC Usage Monitoring with SLURM | Common Commands in Slurm | `#guide-slurm-tscc-usage-monitoring-with-slurm` |

Additional former topic fragments and their canonical fragments: `#narrow-wysiwyg-8`.

## Account and usage

Source [docs/account.mdx](../../docs/account.mdx). Old topic `/account/` → `#account`. Preserve the former root bookmark `#account` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–15 | Introduction and source setup | Account and usage | `#account` |
| 16–111 | Managing User Account | Account and usage | `#guide-account-managing-user-account` |
| 112–121 | Find account(s) by description substring match | Managing User Account | `#guide-account-find-accounts-by-description-substring-match` |
| 122–134 | Important Note: | Managing User Account | `#guide-account-important-note` |

Additional former topic fragments and their canonical fragments: `#narrow-wysiwyg-7`, `#cwos` → `#guide-account-cwos`, `#tscc_client_2` → `#guide-account-tscc_client_2`.

## Open OnDemand

Source [docs/open-ondemand.mdx](../../docs/open-ondemand.mdx). Old topic `/open-ondemand/` → `#open-ondemand`. Preserve the former root bookmark `#open-ondemand` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–7 | Introduction and source setup | Open OnDemand | `#open-ondemand` |
| 8–15 | Open OnDemand on TSCC | Open OnDemand | `#guide-open-ondemand-open-ondemand-on-tscc` |
| 16–23 | Logging in to the TSCC Portal | Open OnDemand on TSCC | `#guide-open-ondemand-logging-in-to-the-tscc-portal` |
| 24–34 | Running Jupyter on TSCC | Open OnDemand on TSCC | `#guide-open-ondemand-running-jupyter-on-tscc` |

Additional former topic fragments and their canonical fragments: `#narrow-wysiwyg-9`.

## Citations and publications

Source [docs/citations.mdx](../../docs/citations.mdx). Old topic `/citations/` → `#citations`. Preserve the former root bookmark `#citations` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–7 | Introduction and source setup | Citations and publications | `#citations` |
| 8–9 | Citations & Publications | Citations and publications | `#guide-citations-citations--publications` |
| 10–13 | How to cite the TSCC | Citations & Publications | `#guide-citations-how-to-cite-the-tscc` |
| 14–17 | Example | How to cite the TSCC | `#guide-citations-example` |
| 18–22 | Publications | Citations & Publications | `#guide-citations-publications` |

Additional former topic fragments and their canonical fragments: `#narrow-wysiwyg-10`.

## TSCC Condo

Source [docs/condo.mdx](../../docs/condo.mdx). Old topic `/condo/` → `condo/`. Preserve the former root bookmark `#condo` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–9 | Introduction and source setup | TSCC Condo | page title |
| 10–21 | TSCC Condo Computing Program | TSCC Condo | `#guide-condo-tscc-condo-computing-program` |
| 22–27 | Compute Resources Available for Purchase | TSCC Condo | `#guide-condo-compute-resources-available-for-purchase` |
| 28–31 | CPU Nodes | Compute Resources Available for Purchase | `#guide-condo-cpu` |
| 32–37 | GPU Nodes | Compute Resources Available for Purchase | `#guide-condo-gpu` |
| 38–45 | Service Fees | Compute Resources Available for Purchase | `#guide-condo-service-fees` |
| 46–59 | Indirect Costs (IDC) for UC San Diego Users | TSCC Condo | `#guide-condo-indirect-costs-idc-for-uc-san-diego-users` |
| 60–63 | Warranty | TSCC Condo | `#guide-condo-warranty` |
| 64–71 | Time-sharing on Condo Nodes | TSCC Condo | `#guide-condo-time-sharing-on-condo-nodes` |
| 72–80 | Join the Condo Program | TSCC Condo | `#guide-condo-join-the-condo-program` |

Additional former topic fragments and their canonical fragments: `#narrow-wysiwyg-1` → `#guide-condo-narrow-wysiwyg-1`, `#narrow-wysiwyg-2` → `#guide-condo-narrow-wysiwyg-2`, `#cpu` → `#guide-condo-cpu`, `#gpu` → `#guide-condo-gpu`, `#narrow-wysiwyg-3` → `#guide-condo-narrow-wysiwyg-3`, `#narrow-wysiwyg-4` → `#guide-condo-narrow-wysiwyg-4`, `#narrow-wysiwyg-6` → `#guide-condo-narrow-wysiwyg-6`.

## TSCC Hotel

Source [docs/hotel.mdx](../../docs/hotel.mdx). Old topic `/hotel/` → `hotel/`. Preserve the former root bookmark `#hotel` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–9 | Introduction and source setup | TSCC Hotel | page title |
| 10–17 | TSCC Hotel Computing Program | TSCC Hotel | `#guide-hotel-tscc-hotel-computing-program` |
| 18–25 | Compute Resources Available for Purchase | TSCC Hotel Computing Program | `#guide-hotel-compute-resources-available-for-purchase` |
| 26–37 | Indirect Costs (IDC) for UC San Diego Users | TSCC Hotel | `#guide-hotel-indirect-costs-idc-for-uc-san-diego-users` |
| 38–46 | Join the Hotel Program | TSCC Hotel | `#guide-hotel-join-the-hotel-program` |

Additional former topic fragments and their canonical fragments: `#narrow-wysiwyg-1` → `#guide-hotel-narrow-wysiwyg-1`, `#narrow-wysiwyg-2` → `#guide-hotel-narrow-wysiwyg-2`, `#narrow-wysiwyg-3` → `#guide-hotel-narrow-wysiwyg-3`.

## TSCC NIST 800-171 Compliant Environment

Source [docs/nist-800-171.mdx](../../docs/nist-800-171.mdx). Old topic `/nist-800-171/` → `nist-800-171/`. Preserve the former root bookmark `#nist-800-171` at that destination.

| Lines | Source heading or block | Proposed parent | Fragment |
| --- | --- | --- | --- |
| 1–11 | Introduction and source setup | TSCC NIST 800-171 Compliant Environment | page title |
| 12–15 | Who Should Use This Environment | TSCC NIST 800-171 Compliant Environment | `#guide-nist-800-171-who-should-use-this-environment` |
| 16–23 | How to Request Access | TSCC NIST 800-171 Compliant Environment | `#guide-nist-800-171-how-to-request-access` |
| 24–29 | Available Usage Models | TSCC NIST 800-171 Compliant Environment | `#guide-nist-800-171-available-usage-models` |
| 30–35 | Rates | TSCC NIST 800-171 Compliant Environment | `#guide-nist-800-171-rates` |
| 36–49 | Indirect Costs (IDC) for UC San Diego Users | TSCC NIST 800-171 Compliant Environment | `#guide-nist-800-171-indirect-costs-idc-for-uc-san-diego-users` |
| 50–55 | Onboarding Process | TSCC NIST 800-171 Compliant Environment | `#guide-nist-800-171-onboarding-process` |
| 56–60 | Questions | TSCC NIST 800-171 Compliant Environment | `#guide-nist-800-171-questions` |

Additional former topic fragments and their canonical fragments: `#narrow-wysiwyg-1` → `#guide-nist-800-171-narrow-wysiwyg-1`, `#narrow-wysiwyg-2` → `#guide-nist-800-171-narrow-wysiwyg-2`, `#narrow-wysiwyg-4` → `#guide-nist-800-171-narrow-wysiwyg-4`.

## Reconciliation before publication

The inventory covers 110 source headings and 136 entries in the baseline topic fragment maps. For each non-heading block, compare normalized source and rendered destination content, including literal whitespace inside scripts. Check that each recognized bookmark reaches the same passage and that every rendered heading appears at the intended level. Inspect the Hotel charging formula, the OpenMP script breakdown, and the home-directory advice together with their surrounding material before finalizing the tree.

## Candidate editorial disposition

Home-directory quotas, paths, and usage advice belong to Home File System Overview. Lustre, project storage, and node-local storage are sibling file-system subjects. The OpenMP script breakdown stays beneath its example. Retain “Running Jobs in TSCC” as introductory text with its stable anchor, allowing the nested examples and breakdown to fit six heading levels. Retain the Hotel charging formula as literal body text beside its examples. Hotel and Condo job examples stay with the core job instructions. Dedicated program, policy, and fee descriptions belong to the three companions.

All 14 MDX sources were reviewed for command presentation. Standalone command groups occur in access (4), account (9), allocations (5), Slurm (3), software (11), storage (1), and submit-jobs (28). Short command references stay inline. The baseline check compares reviewed source ranges after stripping these presentation wrappers and retaining the underlying characters.
