import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import backyardBefore from "@/assets/backyard-cleanout-before.jpeg.asset.json";
import backyardAfter from "@/assets/backyard-cleanout-after.jpeg.asset.json";
import patioBefore from "@/assets/patio-furniture-before.jpeg.asset.json";
import patioAfter from "@/assets/patio-furniture-after.jpeg.asset.json";
import fenceBefore from "@/assets/fence-line-before.jpeg.asset.json";
import fenceAfter from "@/assets/fence-line-after.jpeg.asset.json";
import stumpBefore from "@/assets/stump-grinding-before.jpeg.asset.json";
import stumpAfter from "@/assets/stump-grinding-after.jpeg.asset.json";
import gardenBefore from "@/assets/garden-junk-before.jpeg.asset.json";
import gardenAfter from "@/assets/garden-junk-after.jpeg.asset.json";
import treeBefore from "@/assets/tree-cleanup-before.jpeg.asset.json";
import treeAfter from "@/assets/tree-cleanup-after-other-angle.jpeg.asset.json";
import sideYardBefore from "@/assets/side-yard-cleanout-before.jpeg.asset.json";
import sideYardAfter from "@/assets/side-yard-cleanout-after.jpeg.asset.json";
import loadingZoneBefore from "@/assets/loading-zone-cleanup-before.jpeg.asset.json";
import loadingZoneAfter from "@/assets/loading-zone-cleanup-after.jpeg.asset.json";
import demolitionBefore from "@/assets/structure-demolition-before.jpeg.asset.json";
import demolitionAfter from "@/assets/structure-demolition-after.jpeg.asset.json";

const jobs = [
  { title: "Backyard junk cleanout", before: backyardBefore, after: backyardAfter, beforeAlt: "Furniture, bags and household debris piled in a fenced backyard", afterAlt: "The same backyard cleared of the junk pile beside the hauling trailer" },
  { title: "Patio furniture removal", before: patioBefore, after: patioAfter, beforeAlt: "A sofa and unwanted furniture on a covered concrete patio", afterAlt: "The same covered patio after the sofa and unwanted items were removed" },
  { title: "Fence-line cleanup", before: fenceBefore, after: fenceAfter, beforeAlt: "Shelving and discarded materials beside a wooden fence", afterAlt: "The same fence line clear of shelving and discarded materials" },
  { title: "Stump grinding", before: stumpBefore, after: stumpAfter, beforeAlt: "A tree stump beside a wooden fence with a stump grinder ready to work", afterAlt: "The same fence-side garden bed after the stump was ground down" },
  { title: "Garden junk removal", before: gardenBefore, after: gardenAfter, beforeAlt: "An unwanted chair, logs and debris beside a garden hedge and walkway", afterAlt: "The same garden hedge and walkway after the chair, logs and debris were removed" },
  { title: "Tree-area cleanup", before: treeBefore, after: treeAfter, beforeAlt: "A leafy tree surrounded by scattered items and a ladder beside a covered patio", afterAlt: "The same tree and gravel area with the lower trunk exposed and surrounding items cleared" },
  { title: "Side-yard cleanout", before: sideYardBefore, after: sideYardAfter, beforeAlt: "Discarded furniture and bags in a gravel side yard beside a gray house and blue shed", afterAlt: "The same gravel side yard cleared of the discarded furniture and bags beside the hauling trailer" },
  { title: "Commercial loading-zone cleanup", before: loadingZoneBefore, after: loadingZoneAfter, beforeAlt: "Boxes, packaging and unwanted materials piled in a marked commercial loading zone", afterAlt: "The same loading zone with the boxes and unwanted materials removed and the floor cleared" },
  { title: "Small structure demolition", before: demolitionBefore, after: demolitionAfter, beforeAlt: "A small yellow structure standing on a wooded property before demolition", afterAlt: "The same wooded site after the structure was dismantled and debris hauled away, with the base still visible" },
];

export function JobCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap());
    update();
    api.on("select", update);
    return () => { api.off("select", update); };
  }, [api]);

  return (
    <Carousel setApi={setApi} opts={{ align: "start" }} aria-label="Before and after hauling jobs">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <h2 className="font-bebas text-5xl md:text-6xl">BEFORE &amp; AFTER</h2>
        <div className="flex items-center gap-3">
          <span className="min-w-14 text-center font-bebas text-xl text-moss" aria-live="polite">{current + 1} / {jobs.length}</span>
          <CarouselPrevious title="Previous job" className="static h-11 w-11 translate-y-0 rounded-md border-forest/30 bg-off-white text-forest hover:bg-forest hover:text-off-white" />
          <CarouselNext title="Next job" className="static h-11 w-11 translate-y-0 rounded-md border-forest/30 bg-off-white text-forest hover:bg-forest hover:text-off-white" />
        </div>
      </div>
      <CarouselContent>
        {jobs.map((job) => (
          <CarouselItem key={job.title} aria-label={job.title}>
            <div className="grid grid-cols-2 gap-3 md:gap-6">
              {([
                { label: "Before", image: job.before, alt: job.beforeAlt },
                { label: "After", image: job.after, alt: job.afterAlt },
              ]).map((photo) => (
                <figure key={photo.label} className="min-w-0">
                  <figcaption className={`mb-3 border-l-4 pl-3 font-bebas text-2xl ${photo.label === "After" ? "border-moss text-forest" : "border-near-black text-near-black"}`}>{photo.label}</figcaption>
                  <div className="aspect-3/4 overflow-hidden rounded-md bg-near-black/5 md:aspect-4/3">
                    <img src={photo.image.url} alt={photo.alt} width={photo.label === "Before" && job.title === "Stump grinding" ? 720 : 480} height={640} loading="lazy" draggable={false} className="h-full w-full object-contain" />
                  </div>
                </figure>
              ))}
            </div>
            <h3 className="mt-5 font-bebas text-3xl">{job.title}</h3>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}