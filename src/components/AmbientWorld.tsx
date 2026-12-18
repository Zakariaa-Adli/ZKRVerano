import OceanCanvas from "./OceanCanvas";

/**
 * The page doesn't open with a hero image — it takes place inside one
 * continuous, quiet world for its entire length. This is the reused
 * procedural ocean field, but demoted from "the hero" to ambient depth:
 * fixed behind everything, dimmed under a wash so it never competes with
 * the typography sitting on top of it anywhere on the page.
 */
export default function AmbientWorld() {
  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <OceanCanvas />
      <div className="absolute inset-0" style={{ background: "rgba(11,7,16,0.66)" }} />
    </div>
  );
}
