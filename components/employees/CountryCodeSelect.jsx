// "use client";

// import { useMemo, useState } from "react";
// import { Popover } from "radix-ui";
// import { Check, ChevronDown, Search } from "lucide-react";
// import { cn } from "@/lib/utils";

// // shown at the top of the list, in this order
// const popularCountries = ["US", "IN", "CA", "MX"];
// const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

// // image flags, because Windows does not render flag emojis
// function Flag({ country }) {
//   return (
//     <img
//       src={`https://flagcdn.com/w40/${country.toLowerCase()}.png`}
//       alt=""
//       loading="lazy"
//       className="h-4 w-6 shrink-0 rounded-[2px] object-cover"
//       onError={(event) => {
//         event.currentTarget.style.visibility = "hidden";
//       }}
//     />
//   );
// }

// export default function CountryCodeSelect({
//   name,
//   options,
//   defaultValue = "US",
//   className,
//   "aria-label": ariaLabel = "Country calling code",
// }) {
//   const [value, setValue] = useState(defaultValue);
//   const [open, setOpen] = useState(false);
//   const [query, setQuery] = useState("");

//   const countries = useMemo(
//     () =>
//       options
//         .map((option) => ({ ...option, label: regionNames.of(option.country) ?? option.country }))
//         .sort((a, b) => a.label.localeCompare(b.label)),
//     [options],
//   );
//   const selected = countries.find((item) => item.country === value);

//   // search by country name, ISO code (IN) or calling code (91 / +91)
//   const text = query.trim().toLowerCase();
//   const digits = text.replace(/^\+/, "");
//   const matches = text
//     ? countries.filter(
//         (item) =>
//           item.label.toLowerCase().includes(text) ||
//           item.country.toLowerCase() === text ||
//           (/^\d+$/.test(digits) && item.code.slice(1).startsWith(digits)),
//       )
//     : countries;

//   const groups = text
//     ? [["Results", matches]]
//     : [
//         ["Popular", popularCountries.map((code) => countries.find((item) => item.country === code)).filter(Boolean)],
//         ["All countries", countries],
//       ];

//   function changeOpen(nextOpen) {
//     setOpen(nextOpen);
//     setQuery("");
//   }

//   function choose(country) {
//     setValue(country);
//     changeOpen(false);
//   }

//   return (
//     // modal: keeps mouse-wheel scrolling and typing working inside a Dialog / Sheet
//     <Popover.Root open={open} onOpenChange={changeOpen} modal>
//       <input type="hidden" name={name} value={value} />
//       <Popover.Trigger asChild>
//         <button
//           type="button"
//           aria-label={`${ariaLabel}: ${selected?.label ?? value} ${selected?.code ?? ""}`}
//           className={cn("flex items-center justify-between gap-1 text-left", className)}
//         >
//           <span className="flex min-w-0 items-center gap-2">
//             <Flag key={value} country={value} />
//             <span className="truncate">{selected?.code}</span>
//           </span>
//           <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
//         </button>
//       </Popover.Trigger>
//       <Popover.Portal>
//         <Popover.Content
//           align="start"
//           sideOffset={6}
//           collisionPadding={12}
//           className="z-[70] flex max-h-[min(22rem,var(--radix-popover-content-available-height))] w-72 max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-xl outline-none"
//         >
//           <div className="relative shrink-0 border-b p-2">
//             <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-muted-foreground" />
//             <input
//               autoFocus
//               value={query}
//               onChange={(event) => setQuery(event.target.value)}
//               onKeyDown={(event) => {
//                 if (event.key !== "Enter") return;
//                 event.preventDefault();
//                 if (text && matches.length) choose(matches[0].country);
//               }}
//               aria-label="Search country"
//               placeholder="Search"
//               className="h-9 w-full rounded-lg border bg-background pr-2 pl-9 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
//             />
//           </div>
//           <div className="min-h-0 flex-1 overflow-y-auto py-1">
//             {matches.length === 0 && (
//               <p className="px-3 py-6 text-center text-sm text-muted-foreground">No country found.</p>
//             )}
//             {matches.length > 0 &&
//               groups.map(([title, items]) => (
//                 <div key={title} role="group" aria-label={title}>
//                   <p className="px-3 pt-2 pb-1 text-xs font-semibold text-muted-foreground">{title}</p>
//                   {items.map((item) => (
//                     <button
//                       key={item.country}
//                       type="button"
//                       aria-pressed={item.country === value}
//                       onClick={() => choose(item.country)}
//                       className={cn(
//                         "flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-muted focus-visible:bg-muted focus-visible:outline-none",
//                         item.country === value && "bg-blue-500/10 font-semibold text-blue-600 dark:text-blue-400",
//                       )}
//                     >
//                       <Flag country={item.country} />
//                       <span className="min-w-0 flex-1 truncate">{item.label}</span>
//                       <span className="tabular-nums">{item.code}</span>
//                       <Check aria-hidden="true" className={cn("size-4 shrink-0", item.country !== value && "invisible")} />
//                     </button>
//                   ))}
//                 </div>
//               ))}
//           </div>
//         </Popover.Content>
//       </Popover.Portal>
//     </Popover.Root>
//   );
// }

//now this file using bith employee and login
"use client";

import { useMemo, useState } from "react";
import { Popover } from "radix-ui";
import { Check, ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";

// shown at the top of the list, in this order
const popularCountries = ["US", "IN", "CA", "MX"];
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

// image flags, because Windows does not render flag emojis
function Flag({ country }) {
  return (
    <img
      src={`https://flagcdn.com/w40/${country.toLowerCase()}.png`}
      alt=""
      loading="lazy"
      className="h-4 w-6 shrink-0 rounded-[2px] object-cover"
      onError={(event) => {
        event.currentTarget.style.visibility = "hidden";
      }}
    />
  );
}

export default function CountryCodeSelect({
  name,
  options,
  defaultValue = "US",
  onChange,
  searchPlaceholder = "Search",
  className,
  "aria-label": ariaLabel = "Country calling code",
}) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const countries = useMemo(
    () =>
      options
        .map((option) => ({ ...option, label: regionNames.of(option.country) ?? option.country }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    [options],
  );
  const selected = countries.find((item) => item.country === value);

  // search by country name, ISO code (IN) or calling code (91 / +91)
  const text = query.trim().toLowerCase();
  const digits = text.replace(/^\+/, "");
  const matches = text
    ? countries.filter(
        (item) =>
          item.label.toLowerCase().includes(text) ||
          item.country.toLowerCase() === text ||
          (/^\d+$/.test(digits) && item.code.slice(1).startsWith(digits)),
      )
    : countries;

  const groups = text
    ? [["Results", matches]]
    : [
        ["Popular", popularCountries.map((code) => countries.find((item) => item.country === code)).filter(Boolean)],
        ["All countries", countries],
      ];

  function changeOpen(nextOpen) {
    setOpen(nextOpen);
    setQuery("");
  }

  function choose(country) {
    setValue(country);
    onChange?.(country);
    changeOpen(false);
  }

  return (
    // modal: keeps mouse-wheel scrolling and typing working inside a Dialog / Sheet
    <Popover.Root open={open} onOpenChange={changeOpen} modal>
      <input type="hidden" name={name} value={value} />
      <Popover.Trigger asChild>
        <button
          type="button"
          aria-label={`${ariaLabel}: ${selected?.label ?? value} ${selected?.code ?? ""}`}
          className={cn("flex items-center justify-between gap-1 text-left", className)}
        >
          <span className="flex min-w-0 items-center gap-2">
            <Flag key={value} country={value} />
            <span className="truncate">{selected?.code}</span>
          </span>
          <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={6}
          collisionPadding={12}
          className="z-[70] flex max-h-[min(22rem,var(--radix-popover-content-available-height))] w-72 max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-xl outline-none"
        >
          <div className="relative shrink-0 border-b p-2">
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== "Enter") return;
                event.preventDefault();
                if (text && matches.length) choose(matches[0].country);
              }}
              aria-label="Search country"
              placeholder={searchPlaceholder}
              className="h-9 w-full rounded-lg border bg-background pr-2 pl-9 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto py-1">
            {matches.length === 0 && (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">No country found.</p>
            )}
            {matches.length > 0 &&
              groups.map(([title, items]) => (
                <div key={title} role="group" aria-label={title}>
                  <p className="px-3 pt-2 pb-1 text-xs font-semibold text-muted-foreground">{title}</p>
                  {items.map((item) => (
                    <button
                      key={item.country}
                      type="button"
                      aria-pressed={item.country === value}
                      onClick={() => choose(item.country)}
                      className={cn(
                        "flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-muted focus-visible:bg-muted focus-visible:outline-none",
                        item.country === value && "bg-blue-500/10 font-semibold text-blue-600 dark:text-blue-400",
                      )}
                    >
                      <Flag country={item.country} />
                      <span className="min-w-0 flex-1 truncate">{item.label}</span>
                      <span className="tabular-nums">{item.code}</span>
                      <Check aria-hidden="true" className={cn("size-4 shrink-0", item.country !== value && "invisible")} />
                    </button>
                  ))}
                </div>
              ))}
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}