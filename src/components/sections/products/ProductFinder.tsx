"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import {
  catalogCopy,
  productCount,
  productGroups,
  productImage,
  productSystems,
  type ProductSystem,
} from "@/content/products";

type Filter = ProductSystem | "all";

/** รายการสินค้า + ตัวกรองตามระบบ (dropdown แบบ listbox ใช้คีย์บอร์ดได้) */
export default function ProductFinder({ locale }: { locale: Locale }) {
  const copy = catalogCopy[locale];
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open]);

  const selectedIndex = Math.max(
    0,
    productSystems.findIndex((s) => s.value === filter),
  );
  const selectedLabel = productSystems[selectedIndex]?.label[locale];
  const shows = (systems: ProductSystem[]) => filter === "all" || systems.includes(filter);
  const visibleCount =
    filter === "all" ? productCount : productGroups.flatMap((g) => g.products).filter((p) => shows(p.systems)).length;

  const openList = () => {
    setActive(selectedIndex);
    setOpen(true);
  };
  const pick = (index: number) => {
    const option = productSystems[index];
    if (option) setFilter(option.value);
    setOpen(false);
    buttonRef.current?.focus();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) return openList();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + productSystems.length) % productSystems.length);
    } else if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      pick(active);
    } else if (event.key === "Escape" && open) {
      setOpen(false);
    }
  };

  return (
    <>
      <div className="p-head">
        <div className="rv">
          <h2 className="gt">{copy.productsTitle}</h2>
          <p>{copy.productsLead}</p>
        </div>
        <div className="finder rv">
          <span className="flab" id="sysLab">
            {copy.filterLabel}
          </span>
          <div ref={rootRef} className={`dd ${open ? "open" : ""}`}>
            <button
              ref={buttonRef}
              type="button"
              id="ddBtn"
              className="dd-btn"
              aria-haspopup="listbox"
              aria-expanded={open}
              aria-controls="ddList"
              aria-labelledby="sysLab ddBtn"
              onClick={() => (open ? setOpen(false) : openList())}
              onKeyDown={onKeyDown}
            >
              {selectedLabel}
            </button>
            <ul id="ddList" className="dd-list" role="listbox" tabIndex={-1} aria-labelledby="sysLab">
              {productSystems.map((s, i) => (
                <li
                  key={s.value}
                  role="option"
                  aria-selected={i === selectedIndex}
                  className={open && i === active ? "act" : undefined}
                  onClick={() => pick(i)}
                  onMouseEnter={() => setActive(i)}
                >
                  {s.label[locale]}
                </li>
              ))}
            </ul>
          </div>
          <div className="res" aria-live="polite">
            {copy.showing[0]} <b>{visibleCount}</b> {copy.showing[1]}
          </div>
        </div>
      </div>

      {productGroups.map((group, gi) => {
        const products = group.products.filter((p) => shows(p.systems));
        if (products.length === 0) return null;
        return (
          <div className="grp" id={`g-${group.id}`} key={group.id}>
            <div className="gh rv">
              <span className="gno">{String(gi + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="gt">{group.title[locale]}</h2>
                <p>{group.description[locale]}</p>
                {group.note && (
                  <p className="gnote">
                    <b>{group.note.title[locale]}</b> {group.note.text[locale]}
                  </p>
                )}
              </div>
            </div>
            <div className="pgrid">
              {products.map((product) => (
                <article className="card rv in" key={product.slug}>
                  <div className="pic">
                    <Image
                      src={productImage(product.slug)}
                      alt={product.name}
                      fill
                      sizes="(max-width: 860px) 50vw, (max-width: 1100px) 33vw, 300px"
                    />
                  </div>
                  <div className="cbody">
                    <h3>{product.name}</h3>
                    <p>{product.description[locale]}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
}
