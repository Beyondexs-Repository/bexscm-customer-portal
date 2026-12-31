// "use client";

// import { useEffect, useRef, useState } from "react";
// import { ArrowLeft, ArrowRight, Check, ImagePlus, Loader2, Save, TriangleAlert, UserRoundPlus } from "lucide-react";
// import { AlertDialog } from "radix-ui";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { cn } from "@/lib/utils";

// const steps = ["Basic details", "Access & assignments"];
// /* Static assignment options used before the modal was connected to the API.
// const sampleAssignments = {
//   territory: { placeholder: "Select a territory", options: ["East Territory", "West Territory"] },
//   area: { placeholder: "Select an area", options: ["North Area", "South Area"] },
//   store: { placeholder: "Select a store", options: ["Market Street", "Lakeside"] },
//   department: { placeholder: "Select a department", options: ["Operations", "Purchasing"] },
// };
// */
// const selectClass = "h-10 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm";

// function RoleField({ options, value, onChange }) {
//   return (
//     <label className="grid min-w-0 gap-1.5 text-sm font-medium">
//       <span>Role</span>
//       <select
//         name="role"
//         className={selectClass}
//         value={value}
//         onChange={(event) => onChange(event.target.value)}
//       >
//         {options.map((option) => <option key={option}>{option}</option>)}
//       </select>
//     </label>
//   );
// }

// function ProfilePhotoField() {
//   const [photoUrl, setPhotoUrl] = useState("");
//   const [photoError, setPhotoError] = useState("");

//   useEffect(() => {
//     if (photoUrl) return () => URL.revokeObjectURL(photoUrl);
//   }, [photoUrl]);

//   function selectPhoto(event) {
//     const photo = event.target.files?.[0];
//     event.target.value = "";
//     if (!photo) return;
//     if (!["image/jpeg", "image/png", "image/webp"].includes(photo.type) || photo.size > 5 * 1024 * 1024) {
//       setPhotoError("Choose a JPG, PNG, or WebP image under 5 MB.");
//       return;
//     }
//     setPhotoError("");
//     setPhotoUrl(URL.createObjectURL(photo));
//   }

//   return (
//     <div className="flex min-w-0 items-center gap-4 rounded-xl border border-dashed border-brand/35 bg-brand-accent/50 p-4 sm:flex-col sm:justify-center sm:gap-3 sm:text-center">
//       <Avatar className="size-16 rounded-2xl after:rounded-2xl sm:size-24">
//         <AvatarImage src={photoUrl || undefined} alt="Selected profile photo" className="rounded-2xl" />
//         <AvatarFallback className="rounded-2xl bg-brand-accent text-brand dark:text-blue-400">
//           <ImagePlus aria-hidden="true" className="size-6 sm:size-8" />
//         </AvatarFallback>
//       </Avatar>
//       <div className="min-w-0 space-y-2">
//         <div>
//           <p className="text-sm font-semibold">Profile photo</p>
//           <p className="text-xs text-muted-foreground">Local photo preview</p>
//         </div>
//         <label className="inline-flex max-w-full cursor-pointer">
//           <input
//             type="file"
//             accept="image/jpeg,image/png,image/webp"
//             onChange={selectPhoto}
//             className="peer sr-only"
//           />
//           <span className="rounded-lg border border-brand/25 bg-background px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring dark:text-blue-400">
//             {photoUrl ? "Change photo" : "Choose photo"}
//           </span>
//         </label>
//         {photoError && <p role="alert" className="text-xs text-destructive">{photoError}</p>}
//       </div>
//     </div>
//   );
// }

// export default function AddUserModal({
//   children,
//   open,
//   onOpen,
//   onDiscard,
//   onSave,
//   onFormChange,
//   saving,
//   error,
//   countryOptions,
//   role,
//   roleOptions,
//   onRoleChange,
//   assignmentFields,
//   reportingManager,
//   loadingAssignments,
// }) {
//   const [confirmDiscard, setConfirmDiscard] = useState(false);
//   const [step, setStep] = useState(0);
//   const contentRef = useRef(null);
//   const dismissFocusRef = useRef(null);
//   const isBasicStep = step === 0;

//   function handleOpenChange(nextOpen) {
//     if (saving) return;
//     if (!nextOpen) {
//       dismissFocusRef.current = document.activeElement;
//       setConfirmDiscard(true);
//       return;
//     }

//     setStep(0);
//     onOpen();
//   }

//   function discardDraft() {
//     dismissFocusRef.current = null;
//     onDiscard();
//   }

//   function goToStep(nextStep) {
//     setStep(nextStep);
//     contentRef.current?.scrollTo({ top: 0 });
//   }

//   function handleSubmit(event) {
//     event.preventDefault();
//     if (saving) return;
//     if (isBasicStep) {
//       goToStep(1);
//     } else if (!loadingAssignments) {
//       onSave(event);
//     }
//   }

//   return (
//     <Dialog open={open} onOpenChange={handleOpenChange}>
//       <DialogTrigger asChild>{children}</DialogTrigger>
//       <DialogContent className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-2xl">
//         <DialogHeader className="flex-row items-center gap-3 px-4 py-4 pr-12 sm:px-6 sm:pr-12">
//           <span className="icon-badge size-10">
//             <UserRoundPlus aria-hidden="true" className="size-5" />
//           </span>
//           <div className="grid gap-1">
//             <DialogTitle className="text-lg font-semibold">Add User</DialogTitle>
//             <DialogDescription aria-live="polite">
//               {isBasicStep ? "Enter the user’s contact details." : "Choose the user’s role and location assignments."}
//             </DialogDescription>
//           </div>
//         </DialogHeader>

//         <ol aria-label="Add user progress" className="mx-auto grid w-full max-w-sm shrink-0 grid-cols-2 px-4 pt-1 pb-5">
//           {steps.map((label, index) => (
//             <li
//               key={label}
//               aria-current={step === index ? "step" : undefined}
//               className={cn(
//                 "relative flex min-w-0 flex-col items-center gap-2 text-center text-xs font-medium sm:text-sm",
//                 step === index ? "text-brand dark:text-blue-400" : "text-muted-foreground",
//               )}
//             >
//               {index < steps.length - 1 && (
//                 <span
//                   aria-hidden="true"
//                   className={cn(
//                     "absolute top-[15px] left-[calc(50%+1.25rem)] h-0.5 w-[calc(100%-2.5rem)] rounded-full",
//                     step > index ? "bg-brand" : "bg-border",
//                   )}
//                 />
//               )}
//               <span className={cn(
//                 "grid size-8 shrink-0 place-items-center rounded-full border text-xs font-semibold",
//                 step === index && "border-brand bg-brand-accent",
//                 step > index && "border-brand bg-brand text-brand-foreground",
//                 step < index && "border-border bg-muted/50",
//               )}>
//                 {step > index ? <Check aria-label="Completed" className="size-4" /> : index + 1}
//               </span>
//               <span>{label}</span>
//             </li>
//           ))}
//         </ol>

//         <form onSubmit={handleSubmit} onChange={onFormChange} className="flex min-h-0 flex-col">
//           <div ref={contentRef} inert={saving} className="min-h-0 overflow-y-auto border-t px-4 py-5 sm:px-6">
//             <div hidden={!isBasicStep}>
//               <div className="grid gap-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
//                 <ProfilePhotoField />
//                 <div className="grid min-w-0 gap-4">
//                   <label className="grid gap-1.5 text-sm font-medium">
//                     <span>Full name</span>
//                     <Input
//                       name="name"
//                       className="h-10 bg-background"
//                       autoComplete="name"
//                       placeholder="Enter full name"
//                       maxLength={100}
//                       pattern={".*\\S.*"}
//                       required
//                     />
//                   </label>
//                   <label className="grid gap-1.5 text-sm font-medium">
//                     <span>Email address</span>
//                     <Input
//                       name="email"
//                       className="h-10 bg-background"
//                       type="email"
//                       autoComplete="email"
//                       placeholder="name@example.com"
//                       required
//                     />
//                   </label>
//                   <fieldset className="min-w-0">
//                     <legend className="mb-1.5 text-sm font-medium">Contact number</legend>
//                     <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-2">
//                       <select name="mobileCountry" aria-label="Country calling code" className={selectClass} defaultValue="US">
//                         {countryOptions.map(({ country, code }) => (
//                           <option key={country} value={country}>{country} {code}</option>
//                         ))}
//                       </select>
//                       <Input
//                         name="mobile"
//                         aria-label="Phone number"
//                         className="h-10 bg-background"
//                         type="tel"
//                         autoComplete="tel-national"
//                         placeholder="Enter phone number"
//                       />
//                     </div>
//                   </fieldset>
//                 </div>
//               </div>
//             </div>

//             <div hidden={isBasicStep}>
//               <div className="grid items-start gap-4 sm:grid-cols-2">
//                 <RoleField options={roleOptions} value={role} onChange={onRoleChange} />
//                 {/* Previous mock managers: Avery Morgan and Jordan Lee. */}
//                 {reportingManager}
//                 {assignmentFields}
//               </div>
//             </div>
//           </div>

//           {!isBasicStep && error && <p role="alert" className="px-4 pb-3 text-sm text-destructive sm:px-6">{error}</p>}
//           <DialogFooter className="m-0 shrink-0 flex-row items-center justify-between rounded-none bg-muted/30 px-4 sm:justify-between sm:px-6">
//             <DialogClose asChild>
//               <Button type="button" variant="outline" disabled={saving}>Cancel</Button>
//             </DialogClose>
//             {isBasicStep ? (
//               <Button type="submit">Next <ArrowRight aria-hidden="true" /></Button>
//             ) : (
//               <div className="flex items-center gap-2 sm:gap-3">
//                 <Button type="button" variant="outline" disabled={saving} onClick={() => goToStep(0)}><ArrowLeft aria-hidden="true" /> Back</Button>
//                 <Button type="submit" disabled={saving || loadingAssignments}>
//                   {saving ? <Loader2 aria-hidden="true" className="animate-spin" /> : <Save aria-hidden="true" />}
//                   {saving ? "Saving…" : "Save"}
//                 </Button>
//               </div>
//             )}
//           </DialogFooter>
//         </form>
//       </DialogContent>

//       <AlertDialog.Root open={confirmDiscard} onOpenChange={setConfirmDiscard}>
//         <AlertDialog.Portal>
//           <AlertDialog.Overlay className="fixed inset-0 z-60 bg-black/35" />
//           <AlertDialog.Content
//             className="fixed top-1/2 left-1/2 z-61 grid w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 gap-4 rounded-2xl border bg-popover p-5 text-popover-foreground shadow-xl outline-none"
//             onCloseAutoFocus={(event) => {
//               event.preventDefault();
//               dismissFocusRef.current?.focus({ preventScroll: true });
//             }}
//           >
//             <div className="flex items-start gap-3">
//               <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-destructive/10 text-destructive">
//                 <TriangleAlert aria-hidden="true" className="size-4" />
//               </span>
//               <div className="grid gap-1">
//                 <AlertDialog.Title className="font-semibold">Discard this draft?</AlertDialog.Title>
//                 <AlertDialog.Description className="text-sm text-muted-foreground">
//                   Your entries and photo selection will be cleared.
//                 </AlertDialog.Description>
//               </div>
//             </div>
//             <div className="flex flex-wrap justify-end gap-2">
//               <AlertDialog.Cancel asChild><Button type="button" variant="outline">Keep editing</Button></AlertDialog.Cancel>
//               <AlertDialog.Action asChild><Button type="button" variant="destructive" onClick={discardDraft}>Discard</Button></AlertDialog.Action>
//             </div>
//           </AlertDialog.Content>
//         </AlertDialog.Portal>
//       </AlertDialog.Root>
//     </Dialog>
//   );
// }

// Changed by Radhika 22-12-2026 -12:00 PM
// "use client";

// import { useEffect, useRef, useState } from "react";
// import { ArrowLeft, ArrowRight, Check, ImagePlus, Loader2, Save, TriangleAlert, UserRoundPlus } from "lucide-react";
// import { AlertDialog } from "radix-ui";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { cn } from "@/lib/utils";
// import CountryCodeSelect from "./CountryCodeSelect";

// const steps = ["Basic details", "Access & assignments"];
// /* Static assignment options used before the modal was connected to the API.
// const sampleAssignments = {
//   territory: { placeholder: "Select a territory", options: ["East Territory", "West Territory"] },
//   area: { placeholder: "Select an area", options: ["North Area", "South Area"] },
//   store: { placeholder: "Select a store", options: ["Market Street", "Lakeside"] },
//   department: { placeholder: "Select a department", options: ["Operations", "Purchasing"] },
// };
// */
// const selectClass = "h-10 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm";

// function RoleField({ options, value, onChange }) {
//   return (
//     <label className="grid min-w-0 gap-1.5 text-sm font-medium">
//       <span>Role</span>
//       <select
//         name="role"
//         className={selectClass}
//         value={value}
//         onChange={(event) => onChange(event.target.value)}
//       >
//         {options.map((option) => <option key={option}>{option}</option>)}
//       </select>
//     </label>
//   );
// }

// function ProfilePhotoField() {
//   const [photoUrl, setPhotoUrl] = useState("");
//   const [photoError, setPhotoError] = useState("");

//   useEffect(() => {
//     if (photoUrl) return () => URL.revokeObjectURL(photoUrl);
//   }, [photoUrl]);

//   function selectPhoto(event) {
//     const photo = event.target.files?.[0];
//     event.target.value = "";
//     if (!photo) return;
//     if (!["image/jpeg", "image/png", "image/webp"].includes(photo.type) || photo.size > 5 * 1024 * 1024) {
//       setPhotoError("Choose a JPG, PNG, or WebP image under 5 MB.");
//       return;
//     }
//     setPhotoError("");
//     setPhotoUrl(URL.createObjectURL(photo));
//   }

//   return (
//     <div className="flex min-w-0 items-center gap-4 rounded-xl border border-dashed border-brand/35 bg-brand-accent/50 p-4 sm:flex-col sm:justify-center sm:gap-3 sm:text-center">
//       <Avatar className="size-16 rounded-2xl after:rounded-2xl sm:size-24">
//         <AvatarImage src={photoUrl || undefined} alt="Selected profile photo" className="rounded-2xl" />
//         <AvatarFallback className="rounded-2xl bg-brand-accent text-brand dark:text-blue-400">
//           <ImagePlus aria-hidden="true" className="size-6 sm:size-8" />
//         </AvatarFallback>
//       </Avatar>
//       <div className="min-w-0 space-y-2">
//         <div>
//           <p className="text-sm font-semibold">Profile photo</p>
//           <p className="text-xs text-muted-foreground">Local photo preview</p>
//         </div>
//         <label className="inline-flex max-w-full cursor-pointer">
//           <input
//             type="file"
//             accept="image/jpeg,image/png,image/webp"
//             onChange={selectPhoto}
//             className="peer sr-only"
//           />
//           <span className="rounded-lg border border-brand/25 bg-background px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring dark:text-blue-400">
//             {photoUrl ? "Change photo" : "Choose photo"}
//           </span>
//         </label>
//         {photoError && <p role="alert" className="text-xs text-destructive">{photoError}</p>}
//       </div>
//     </div>
//   );
// }

// export default function AddUserModal({
//   children,
//   open,
//   onOpen,
//   onDiscard,
//   onSave,
//   onFormChange,
//   saving,
//   error,
//   countryOptions,
//   role,
//   roleOptions,
//   onRoleChange,
//   assignmentFields,
//   reportingManager,
//   loadingAssignments,
// }) {
//   const [confirmDiscard, setConfirmDiscard] = useState(false);
//   const [step, setStep] = useState(0);
//   const contentRef = useRef(null);
//   const dismissFocusRef = useRef(null);
//   const isBasicStep = step === 0;

//   function handleOpenChange(nextOpen) {
//     if (saving) return;
//     if (!nextOpen) {
//       dismissFocusRef.current = document.activeElement;
//       setConfirmDiscard(true);
//       return;
//     }

//     setStep(0);
//     onOpen();
//   }

//   function discardDraft() {
//     dismissFocusRef.current = null;
//     onDiscard();
//   }

//   function goToStep(nextStep) {
//     setStep(nextStep);
//     contentRef.current?.scrollTo({ top: 0 });
//   }

//   function handleSubmit(event) {
//     event.preventDefault();
//     if (saving) return;
//     if (isBasicStep) {
//       goToStep(1);
//     } else if (!loadingAssignments) {
//       onSave(event);
//     }
//   }

//   return (
//     <Dialog open={open} onOpenChange={handleOpenChange}>
//       <DialogTrigger asChild>{children}</DialogTrigger>
//       <DialogContent className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-2xl">
//         <DialogHeader className="flex-row items-center gap-3 px-4 py-4 pr-12 sm:px-6 sm:pr-12">
//           <span className="icon-badge size-10">
//             <UserRoundPlus aria-hidden="true" className="size-5" />
//           </span>
//           <div className="grid gap-1">
//             <DialogTitle className="text-lg font-semibold">Add User</DialogTitle>
//             <DialogDescription aria-live="polite">
//               {isBasicStep ? "Enter the user’s contact details." : "Choose the user’s role and location assignments."}
//             </DialogDescription>
//           </div>
//         </DialogHeader>

//         <ol aria-label="Add user progress" className="mx-auto grid w-full max-w-sm shrink-0 grid-cols-2 px-4 pt-1 pb-5">
//           {steps.map((label, index) => (
//             <li
//               key={label}
//               aria-current={step === index ? "step" : undefined}
//               className={cn(
//                 "relative flex min-w-0 flex-col items-center gap-2 text-center text-xs font-medium sm:text-sm",
//                 step === index ? "text-brand dark:text-blue-400" : "text-muted-foreground",
//               )}
//             >
//               {index < steps.length - 1 && (
//                 <span
//                   aria-hidden="true"
//                   className={cn(
//                     "absolute top-[15px] left-[calc(50%+1.25rem)] h-0.5 w-[calc(100%-2.5rem)] rounded-full",
//                     step > index ? "bg-brand" : "bg-border",
//                   )}
//                 />
//               )}
//               <span className={cn(
//                 "grid size-8 shrink-0 place-items-center rounded-full border text-xs font-semibold",
//                 step === index && "border-brand bg-brand-accent",
//                 step > index && "border-brand bg-brand text-brand-foreground",
//                 step < index && "border-border bg-muted/50",
//               )}>
//                 {step > index ? <Check aria-label="Completed" className="size-4" /> : index + 1}
//               </span>
//               <span>{label}</span>
//             </li>
//           ))}
//         </ol>

//         <form onSubmit={handleSubmit} onChange={onFormChange} className="flex min-h-0 flex-col">
//           <div ref={contentRef} inert={saving} className="min-h-0 overflow-y-auto border-t px-4 py-5 sm:px-6">
//             <div hidden={!isBasicStep}>
//               <div className="grid gap-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
//                 <ProfilePhotoField />
//                 <div className="grid min-w-0 gap-4">
//                   <label className="grid gap-1.5 text-sm font-medium">
//                     <span>Full name</span>
//                     <Input
//                       name="name"
//                       className="h-10 bg-background"
//                       autoComplete="name"
//                       placeholder="Enter full name"
//                       maxLength={100}
//                       pattern={".*\\S.*"}
//                       required
//                     />
//                   </label>
//                   <label className="grid gap-1.5 text-sm font-medium">
//                     <span>Email address</span>
//                     <Input
//                       name="email"
//                       className="h-10 bg-background"
//                       type="email"
//                       autoComplete="email"
//                       placeholder="name@example.com"
//                       required
//                     />
//                   </label>
//                   <fieldset className="min-w-0">
//                     <legend className="mb-1.5 text-sm font-medium">Contact number</legend>
//                     <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-2">
//                       <CountryCodeSelect name="mobileCountry" options={countryOptions} defaultValue="US" className={selectClass} />
//                       <Input
//                         name="mobile"
//                         aria-label="Phone number"
//                         className="h-10 bg-background"
//                         type="tel"
//                         autoComplete="tel-national"
//                         placeholder="Enter phone number"
//                         inputMode="numeric"
//                         pattern="[0-9]{10}"
//                         title="Enter a 10-digit phone number"
//                         onChange={(event) => {
//                           event.target.value = event.target.value.replace(/\D/g, "").slice(0, 10);
//                         }}
//                       />
//                     </div>
//                   </fieldset>
//                 </div>
//               </div>
//             </div>

//             <div hidden={isBasicStep}>
//               <div className="grid items-start gap-4 sm:grid-cols-2">
//                 <RoleField options={roleOptions} value={role} onChange={onRoleChange} />
//                 {/* Previous mock managers: Avery Morgan and Jordan Lee. */}
//                 {reportingManager}
//                 {assignmentFields}
//               </div>
//             </div>
//           </div>

//           {!isBasicStep && error && <p role="alert" className="px-4 pb-3 text-sm text-destructive sm:px-6">{error}</p>}
//           <DialogFooter className="m-0 shrink-0 flex-row items-center justify-between rounded-none bg-muted/30 px-4 sm:justify-between sm:px-6">
//             <DialogClose asChild>
//               <Button type="button" variant="outline" disabled={saving}>Cancel</Button>
//             </DialogClose>
//             {isBasicStep ? (
//               <Button type="submit">Next <ArrowRight aria-hidden="true" /></Button>
//             ) : (
//               <div className="flex items-center gap-2 sm:gap-3">
//                 <Button type="button" variant="outline" disabled={saving} onClick={() => goToStep(0)}><ArrowLeft aria-hidden="true" /> Back</Button>
//                 <Button type="submit" disabled={saving || loadingAssignments}>
//                   {saving ? <Loader2 aria-hidden="true" className="animate-spin" /> : <Save aria-hidden="true" />}
//                   {saving ? "Saving…" : "Save"}
//                 </Button>
//               </div>
//             )}
//           </DialogFooter>
//         </form>
//       </DialogContent>

//       <AlertDialog.Root open={confirmDiscard} onOpenChange={setConfirmDiscard}>
//         <AlertDialog.Portal>
//           <AlertDialog.Overlay className="fixed inset-0 z-60 bg-black/35" />
//           <AlertDialog.Content
//             className="fixed top-1/2 left-1/2 z-61 grid w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 gap-4 rounded-2xl border bg-popover p-5 text-popover-foreground shadow-xl outline-none"
//             onCloseAutoFocus={(event) => {
//               event.preventDefault();
//               dismissFocusRef.current?.focus({ preventScroll: true });
//             }}
//           >
//             <div className="flex items-start gap-3">
//               <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-destructive/10 text-destructive">
//                 <TriangleAlert aria-hidden="true" className="size-4" />
//               </span>
//               <div className="grid gap-1">
//                 <AlertDialog.Title className="font-semibold">Discard this draft?</AlertDialog.Title>
//                 <AlertDialog.Description className="text-sm text-muted-foreground">
//                   Your entries and photo selection will be cleared.
//                 </AlertDialog.Description>
//               </div>
//             </div>
//             <div className="flex flex-wrap justify-end gap-2">
//               <AlertDialog.Cancel asChild><Button type="button" variant="outline">Keep editing</Button></AlertDialog.Cancel>
//               <AlertDialog.Action asChild><Button type="button" variant="destructive" onClick={discardDraft}>Discard</Button></AlertDialog.Action>
//             </div>
//           </AlertDialog.Content>
//         </AlertDialog.Portal>
//       </AlertDialog.Root>
//     </Dialog>
//   );
// }

//======Radhika Chaged By 31-12-2026 -- Reports To Various Possible Scenarios
"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ImagePlus, Loader2, Save, TriangleAlert, UserRoundPlus } from "lucide-react";
import { AlertDialog } from "radix-ui";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import CountryCodeSelect from "./CountryCodeSelect";

const steps = ["Basic details", "Access & assignments"];
/* Static assignment options used before the modal was connected to the API.
const sampleAssignments = {
  territory: { placeholder: "Select a territory", options: ["East Territory", "West Territory"] },
  area: { placeholder: "Select an area", options: ["North Area", "South Area"] },
  store: { placeholder: "Select a store", options: ["Market Street", "Lakeside"] },
  department: { placeholder: "Select a department", options: ["Operations", "Purchasing"] },
};
*/
const selectClass = "h-10 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm";

function RoleField({ options, value, onChange }) {
  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-medium">
      <span>Role</span>
      <select
        name="role"
        className={selectClass}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function ProfilePhotoField() {
  const [photoUrl, setPhotoUrl] = useState("");
  const [photoError, setPhotoError] = useState("");

  useEffect(() => {
    if (photoUrl) return () => URL.revokeObjectURL(photoUrl);
  }, [photoUrl]);

  function selectPhoto(event) {
    const photo = event.target.files?.[0];
    event.target.value = "";
    if (!photo) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(photo.type) || photo.size > 5 * 1024 * 1024) {
      setPhotoError("Choose a JPG, PNG, or WebP image under 5 MB.");
      return;
    }
    setPhotoError("");
    setPhotoUrl(URL.createObjectURL(photo));
  }

  return (
    <div className="flex min-w-0 items-center gap-4 rounded-xl border border-dashed border-brand/35 bg-brand-accent/50 p-4 sm:flex-col sm:justify-center sm:gap-3 sm:text-center">
      <Avatar className="size-16 rounded-2xl after:rounded-2xl sm:size-24">
        <AvatarImage src={photoUrl || undefined} alt="Selected profile photo" className="rounded-2xl" />
        <AvatarFallback className="rounded-2xl bg-brand-accent text-brand dark:text-blue-400">
          <ImagePlus aria-hidden="true" className="size-6 sm:size-8" />
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 space-y-2">
        <div>
          <p className="text-sm font-semibold">Profile photo</p>
          <p className="text-xs text-muted-foreground">Local photo preview</p>
        </div>
        <label className="inline-flex max-w-full cursor-pointer">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={selectPhoto}
            className="peer sr-only"
          />
          <span className="rounded-lg border border-brand/25 bg-background px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring dark:text-blue-400">
            {photoUrl ? "Change photo" : "Choose photo"}
          </span>
        </label>
        {photoError && <p role="alert" className="text-xs text-destructive">{photoError}</p>}
      </div>
    </div>
  );
}

export default function AddUserModal({
  children,
  open,
  onOpen,
  onDiscard,
  onSave,
  onFormChange,
  saving,
  error,
  countryOptions,
  role,
  roleOptions,
  onRoleChange,
  assignmentFields,
  reportingManager,
  loadingAssignments,
}) {
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [step, setStep] = useState(0);
  const contentRef = useRef(null);
  const dismissFocusRef = useRef(null);
  const isBasicStep = step === 0;

  function handleOpenChange(nextOpen) {
    if (saving) return;
    if (!nextOpen) {
      dismissFocusRef.current = document.activeElement;
      setConfirmDiscard(true);
      return;
    }

    setStep(0);
    onOpen();
  }

  function discardDraft() {
    dismissFocusRef.current = null;
    onDiscard();
  }

  function goToStep(nextStep) {
    setStep(nextStep);
    contentRef.current?.scrollTo({ top: 0 });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;
    if (isBasicStep) {
      goToStep(1);
    } else if (!loadingAssignments) {
      onSave(event);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-2xl">
        <DialogHeader className="flex-row items-center gap-3 px-4 py-4 pr-12 sm:px-6 sm:pr-12">
          <span className="icon-badge size-10">
            <UserRoundPlus aria-hidden="true" className="size-5" />
          </span>
          <div className="grid gap-1">
            <DialogTitle className="text-lg font-semibold">Add User</DialogTitle>
            <DialogDescription aria-live="polite">
              {isBasicStep ? "Enter the user’s contact details." : "Choose the user’s role and location assignments."}
            </DialogDescription>
          </div>
        </DialogHeader>

        <ol aria-label="Add user progress" className="mx-auto grid w-full max-w-sm shrink-0 grid-cols-2 px-4 pt-1 pb-5">
          {steps.map((label, index) => (
            <li
              key={label}
              aria-current={step === index ? "step" : undefined}
              className={cn(
                "relative flex min-w-0 flex-col items-center gap-2 text-center text-xs font-medium sm:text-sm",
                step === index ? "text-brand dark:text-blue-400" : "text-muted-foreground",
              )}
            >
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-[15px] left-[calc(50%+1.25rem)] h-0.5 w-[calc(100%-2.5rem)] rounded-full",
                    step > index ? "bg-brand" : "bg-border",
                  )}
                />
              )}
              <span className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full border text-xs font-semibold",
                step === index && "border-brand bg-brand-accent",
                step > index && "border-brand bg-brand text-brand-foreground",
                step < index && "border-border bg-muted/50",
              )}>
                {step > index ? <Check aria-label="Completed" className="size-4" /> : index + 1}
              </span>
              <span>{label}</span>
            </li>
          ))}
        </ol>

        <form onSubmit={handleSubmit} onChange={onFormChange} className="flex min-h-0 flex-col">
          <div ref={contentRef} inert={saving} className="min-h-0 overflow-y-auto border-t px-4 py-5 sm:px-6">
            <div hidden={!isBasicStep}>
              <div className="grid gap-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                <ProfilePhotoField />
                <div className="grid min-w-0 gap-4">
                  <label className="grid gap-1.5 text-sm font-medium">
                    <span>Full name</span>
                    <Input
                      name="name"
                      className="h-10 bg-background"
                      autoComplete="name"
                      placeholder="Enter full name"
                      maxLength={100}
                      pattern={".*\\S.*"}
                      required
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium">
                    <span>Email address</span>
                    <Input
                      name="email"
                      className="h-10 bg-background"
                      type="email"
                      autoComplete="email"
                      placeholder="name@example.com"
                      required
                    />
                  </label>
                  <fieldset className="min-w-0">
                    <legend className="mb-1.5 text-sm font-medium">Contact number</legend>
                    <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-2">
                      <CountryCodeSelect name="mobileCountry" options={countryOptions} defaultValue="US" className={selectClass} />
                      <Input
                        name="mobile"
                        aria-label="Phone number"
                        className="h-10 bg-background"
                        type="tel"
                        autoComplete="tel-national"
                        placeholder="Enter phone number"
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        title="Enter a 10-digit phone number"
                        onChange={(event) => {
                          event.target.value = event.target.value.replace(/\D/g, "").slice(0, 10);
                        }}
                      />
                    </div>
                  </fieldset>
                </div>
              </div>
            </div>

            <div hidden={isBasicStep}>
              <div className="grid items-start gap-4 sm:grid-cols-2">
                <RoleField options={roleOptions} value={role} onChange={onRoleChange} />
                {/* Previous mock managers: Avery Morgan and Jordan Lee. */}
                {assignmentFields}
                {reportingManager}
              </div>
            </div>
          </div>

          {!isBasicStep && error && <p role="alert" className="px-4 pb-3 text-sm text-destructive sm:px-6">{error}</p>}
          <DialogFooter className="m-0 shrink-0 flex-row items-center justify-between rounded-none bg-muted/30 px-4 sm:justify-between sm:px-6">
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={saving}>Cancel</Button>
            </DialogClose>
            {isBasicStep ? (
              <Button type="submit">Next <ArrowRight aria-hidden="true" /></Button>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                <Button type="button" variant="outline" disabled={saving} onClick={() => goToStep(0)}><ArrowLeft aria-hidden="true" /> Back</Button>
                <Button type="submit" disabled={saving || loadingAssignments}>
                  {saving ? <Loader2 aria-hidden="true" className="animate-spin" /> : <Save aria-hidden="true" />}
                  {saving ? "Saving…" : "Save"}
                </Button>
              </div>
            )}
          </DialogFooter>
        </form>
      </DialogContent>

      <AlertDialog.Root open={confirmDiscard} onOpenChange={setConfirmDiscard}>
        <AlertDialog.Portal>
          <AlertDialog.Overlay className="fixed inset-0 z-60 bg-black/35" />
          <AlertDialog.Content
            className="fixed top-1/2 left-1/2 z-61 grid w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 gap-4 rounded-2xl border bg-popover p-5 text-popover-foreground shadow-xl outline-none"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              dismissFocusRef.current?.focus({ preventScroll: true });
            }}
          >
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-destructive/10 text-destructive">
                <TriangleAlert aria-hidden="true" className="size-4" />
              </span>
              <div className="grid gap-1">
                <AlertDialog.Title className="font-semibold">Discard this draft?</AlertDialog.Title>
                <AlertDialog.Description className="text-sm text-muted-foreground">
                  Your entries and photo selection will be cleared.
                </AlertDialog.Description>
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <AlertDialog.Cancel asChild><Button type="button" variant="outline">Keep editing</Button></AlertDialog.Cancel>
              <AlertDialog.Action asChild><Button type="button" variant="destructive" onClick={discardDraft}>Discard</Button></AlertDialog.Action>
            </div>
          </AlertDialog.Content>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </Dialog>
  );
}