const PRICING = {
  ec2: {
    "t2.micro": 0.0116,
    "t2.small": 0.023,
    "t3.medium": 0.0416,
    "t3.large": 0.0832
  },
  s3: 0.023,
  rds: {
    "db.t3.micro": 0.017,
    "db.t3.small": 0.034
  }
};

function round2(v) {
  return Math.round(v * 100) / 100;
}

function showResult(ec2Cost, s3Cost, rdsCost) {

  const total = round2(ec2Cost + s3Cost + rdsCost);

  document.getElementById("resEc2").innerText = fmtCurrency(ec2Cost);
  document.getElementById("resS3").innerText = fmtCurrency(s3Cost);
  document.getElementById("resRds").innerText = fmtCurrency(rdsCost);
  document.getElementById("resTotal").innerText = fmtCurrency(total);

  document.getElementById("resultCard").style.display = "block";
}

function validateInputs(
  projectName,
  ec2Type,
  ec2Hours,
  s3Storage,
  rdsType,
  rdsHours
) {

  if (!projectName || projectName.trim() === "") {
    alert("Project name is required");
    return false;
  }

  if (ec2Hours < 0) {
    alert("EC2 hours cannot be negative");
    return false;
  }

  if (s3Storage < 0) {
    alert("S3 storage cannot be negative");
    return false;
  }

  if (rdsHours < 0) {
    alert("RDS hours cannot be negative");
    return false;
  }

  return true;
}

async function calculateAndShow(save = false) {

  const projectName =
    document.getElementById("projectName").value;

  const ec2Type =
    document.getElementById("ec2Type").value || null;

  const ec2Hours =
    Number(document.getElementById("ec2Hours").value || 0);

  const s3Storage =
    Number(document.getElementById("s3Storage").value || 0);

  const rdsType =
    document.getElementById("rdsType").value || null;

  const rdsHours =
    Number(document.getElementById("rdsHours").value || 0);

  if (
    !validateInputs(
      projectName,
      ec2Type,
      ec2Hours,
      s3Storage,
      rdsType,
      rdsHours
    )
  ) {
    return;
  }

  let ec2Cost = 0;
  let s3Cost = 0;
  let rdsCost = 0;

  if (ec2Type && PRICING.ec2[ec2Type]) {
    ec2Cost = round2(PRICING.ec2[ec2Type] * ec2Hours);
  }

  s3Cost = round2(PRICING.s3 * s3Storage);

  if (rdsType && PRICING.rds[rdsType]) {
    rdsCost = round2(PRICING.rds[rdsType] * rdsHours);
  }

  showResult(ec2Cost, s3Cost, rdsCost);

  if (save) {

    const payload = {
      projectName,
      ec2Type,
      ec2Hours,
      s3Storage,
      rdsType,
      rdsHours
    };

    try {

      const res = await fetch(API_BASE, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert("Estimate saved successfully");
      } else {
        const txt = await res.text();
        alert("Save failed: " + txt);
      }

    } catch (err) {
      console.error(err);
      alert("Save failed: " + err.message);
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {

  document
    .getElementById("calculateBtn")
    .addEventListener("click", () => calculateAndShow(false));

  document
    .getElementById("saveBtn")
    .addEventListener("click", () => calculateAndShow(true));

  document
    .getElementById("exportPdfBtn")
    .addEventListener("click", exportPdf);
});

function exportPdf() {

  const { jsPDF } = window.jspdf;

  const doc = new jsPDF();

  const project =
    document.getElementById("projectName").value || "Project";

  const ec2 =
    document.getElementById("resEc2").innerText || "$0.00";

  const s3 =
    document.getElementById("resS3").innerText || "$0.00";

  const rds =
    document.getElementById("resRds").innerText || "$0.00";

  const total =
    document.getElementById("resTotal").innerText || "$0.00";

  doc.setFontSize(16);
  doc.text("Cloud Resource Cost Estimate", 14, 20);

  doc.setFontSize(12);
  doc.text(`Project: ${project}`, 14, 35);
  doc.text(`EC2 Cost: ${ec2}`, 14, 50);
  doc.text(`S3 Cost: ${s3}`, 14, 65);
  doc.text(`RDS Cost: ${rds}`, 14, 80);
  doc.text(`Total Cost: ${total}`, 14, 95);

  doc.save(
    `${project.replace(/\s+/g, "_")}_estimate.pdf`
  );
}