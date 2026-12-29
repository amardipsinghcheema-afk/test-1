"use client";

import { Plus, Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";

export interface AdminBreedRow {
  slug: string;
  species: "COW" | "BUFFALO";
  breedGroup: string;
  nameEn: string;
  namePa: string | null;
  originRegion: string | null;
  isPresentAtFarm: boolean;
  isVerified: boolean;
}

export function BreedManagerModule({ initialBreeds }: { initialBreeds: AdminBreedRow[] }) {
  const [breeds, setBreeds] = useState(initialBreeds);
  const [speciesFilter, setSpeciesFilter] = useState<"ALL" | "COW" | "BUFFALO">("ALL");
  const [search, setSearch] = useState("");
  const [openCreate, setOpenCreate] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [nameEn, setNameEn] = useState("");
  const [species, setSpecies] = useState<"COW" | "BUFFALO">("COW");
  const [originRegion, setOriginRegion] = useState("");
  const [isPresentAtFarm, setIsPresentAtFarm] = useState(false);

  const filtered = breeds.filter((b) => {
    if (speciesFilter !== "ALL" && b.species !== speciesFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return `${b.nameEn} ${b.namePa ?? ""} ${b.originRegion ?? ""}`.toLowerCase().includes(q);
  });

  async function handleCreateBreed(e: FormEvent) {
    e.preventDefault();
    const slug = nameEn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (breeds.some((b) => b.slug === slug)) {
      setStatusMsg(`Duplicate breed prevented: "${nameEn}" already exists in taxonomy.`);
      return;
    }

    const res = await fetch("/api/admin/breeds", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        species,
        breedGroup: species === "BUFFALO" ? "BUFFALO" : "INDIAN_COW",
        nameEn,
        originRegion: originRegion || undefined,
        isPresentAtFarm,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setStatusMsg(data.error || "Unable to save breed record.");
      return;
    }
    setBreeds((prev) => [
      {
        slug,
        species,
        breedGroup: species === "BUFFALO" ? "BUFFALO" : "INDIAN_COW",
        nameEn,
        namePa: null,
        originRegion: originRegion || null,
        isPresentAtFarm,
        isVerified: true,
      },
      ...prev,
    ]);
    setNameEn("");
    setOriginRegion("");
    setOpenCreate(false);
    setStatusMsg(`Added breed "${nameEn}" to taxonomy.`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ivory-subtle" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 21+ cow & buffalo breeds..."
              className="w-64 rounded-sm border border-gold/25 bg-charcoal py-2 pr-3 pl-9 text-xs text-ivory placeholder:text-ivory-subtle focus:border-gold focus:outline-none"
            />
          </div>
          {(["ALL", "COW", "BUFFALO"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSpeciesFilter(tab)}
              className={`rounded-sm px-3 py-2 text-xs font-medium cursor-pointer ${
                speciesFilter === tab
                  ? "bg-gold text-obsidian"
                  : "border border-gold/25 text-ivory-muted hover:text-ivory"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <Button type="button" variant="primary" size="sm" onClick={() => setOpenCreate(true)}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Verified Breed</span>
        </Button>
      </div>

      {statusMsg && (
        <div role="status" className="rounded-sm border border-gold/30 bg-gold/10 px-4 py-2.5 text-xs text-ivory">
          {statusMsg}
        </div>
      )}

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-gold/20 bg-obsidian/70 text-[11px] tracking-[0.12em] text-ivory-subtle uppercase">
                <tr>
                  <th className="px-4 py-3">Breed Name</th>
                  <th className="px-4 py-3">Species</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Origin Region</th>
                  <th className="px-4 py-3 text-right">Farm Presence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/10">
                {filtered.map((breed) => (
                  <tr key={breed.slug} className="hover:bg-charcoal-light/40">
                    <td className="px-4 py-3">
                      <p className="font-medium text-ivory">{breed.nameEn}</p>
                      {breed.namePa && <p className="text-[11px] text-ivory-subtle">{breed.namePa}</p>}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={breed.species === "COW" ? "gold" : "neutral"}>
                        {breed.species}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-ivory-muted">{breed.breedGroup.replace(/_/g, " ")}</td>
                    <td className="px-4 py-3 text-ivory-muted">{breed.originRegion || "—"}</td>
                    <td className="px-4 py-3 text-right">
                      <Badge variant={breed.isPresentAtFarm ? "emerald" : "neutral"} showDot>
                        {breed.isPresentAtFarm ? "Confirmed at Farm" : "Educational Reference Only"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Modal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        title="Add Breed Classification"
        description="Duplicate breed slugs are blocked automatically. Only mark Confirmed at Farm when verified by the owner."
      >
        <form onSubmit={handleCreateBreed} className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">Breed Name *</label>
              <input
                type="text"
                required
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-ivory-muted">Species</label>
              <select
                value={species}
                onChange={(e) => setSpecies(e.target.value as "COW" | "BUFFALO")}
                className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
              >
                <option value="COW">Cow</option>
                <option value="BUFFALO">Buffalo</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs text-ivory-muted">Verified Origin Region</label>
            <input
              type="text"
              value={originRegion}
              onChange={(e) => setOriginRegion(e.target.value)}
              className="w-full rounded-sm border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory"
            />
          </div>
          <label className="flex items-center gap-2 text-xs text-ivory-muted">
            <input
              type="checkbox"
              checked={isPresentAtFarm}
              onChange={(e) => setIsPresentAtFarm(e.target.checked)}
              className="h-4 w-4 accent-gold"
            />
            Owner confirms this breed is currently present at Ranja Dairy Farmer
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => setOpenCreate(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Breed
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
