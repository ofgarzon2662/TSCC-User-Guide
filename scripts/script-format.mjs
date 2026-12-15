// These six imported examples have known formatting defects. Do not
// reindent arbitrary scripts or collapse alignment inside comments or strings.
export function formatScript(id, script) {
  if (id === "access" && script.startsWith("#TSCC Account\n  Host tscc\n\n")) {
    return script.replace("\n  Host tscc\n\n", "\nHost tscc\n")
      .replace(/^ +(?=ControlMaster auto$|ControlPersist 10$)/gm, "  ");
  }
  if (id !== "submit-jobs") return script;
  if (script.startsWith("!/bin/bash\n#SBATCH --job-name  openmp-slurm ")) {
    return "#" + script.replace("--job-name #SBATCH --output", "--job-name\n#SBATCH --output");
  }

  const hotel = /^#!\/bin\/bash\n\n? #SBATCH --partition=hotel(?:-gpu)?\n/.test(script);
  const tensorflow = script.startsWith("import tensorflow as tf\n");
  const amber = script.startsWith("#!/bin/bash #SBATCH -J amber-slurm ");
  if (!hotel && !tensorflow && !amber) return script;
  return script.replace(/^ (?=\S)/gm, "")
    .replace("#!/bin/bash #SBATCH -J", "#!/bin/bash\n#SBATCH -J")
    .replace("singularity exec -nv     tensorflow2.9.sif    python", "singularity exec -nv tensorflow2.9.sif python")
    .replace("srun  -n 1 --mpi=pmi2", "srun -n 1 --mpi=pmi2");
}
