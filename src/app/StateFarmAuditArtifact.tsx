"use client";

import { useId, useState } from "react";
import { CaseStudyExpandableFigure } from "@/app/CaseStudyImageLightbox";
import {
  stateFarmArchitectureImages,
  stateFarmArchitectureImageSize,
} from "@/data/state-farm-architecture-case-study";
import styles from "./state-farm.module.css";

export function StateFarmAuditArtifact() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div>
      <button
        type="button"
        className={styles.auditToggle}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Hide original spreadsheet excerpt" : "View original spreadsheet excerpt"}
      </button>
      {open ? (
        <div id={panelId}>
          <CaseStudyExpandableFigure
            src={stateFarmArchitectureImages.taxonomyLabels}
            alt="Spreadsheet excerpt comparing vehicle loan page content that appears on other vehicle loans, car loans, or both."
            width={stateFarmArchitectureImageSize.taxonomyLabels.width}
            height={stateFarmArchitectureImageSize.taxonomyLabels.height}
            captionMeta="Content audit"
            caption="Spreadsheet excerpt comparing shared and product-specific vehicle-loan content."
          />
        </div>
      ) : null}
    </div>
  );
}
