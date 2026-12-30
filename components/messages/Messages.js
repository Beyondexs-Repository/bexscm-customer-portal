// "use client"

// import { useEffect, useRef, useState } from "react"
// import Link from "next/link"
// import { useTranslations } from "next-intl"
// import {
//   Camera,
//   CheckCheck,
//   ChevronUp,
//   CircleX,
//   Clock3,
//   FileText,
//   Loader2,
//   Maximize2,
//   Paperclip,
//   Search,
//   Send,
//   X,
// } from "lucide-react"

// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"
// import { useDispatch } from "react-redux"
// import { PostMessages } from "../../redux/slices/postSlice"


// const fallbackAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Crate"

// function formatTime(value) {
//   if (!value) return ""

//   return new Intl.DateTimeFormat(undefined, {
//     hour: "numeric",
//     minute: "2-digit",
//   }).format(new Date(value))
// }

// function formatDate(value) {
//   if (!value) return ""

//   const date = new Date(value)
//   const today = new Date()

//   if (date.toDateString() === today.toDateString()) return "Today"

//   return new Intl.DateTimeFormat(undefined, {
//     month: "short",
//     day: "numeric",
//   }).format(date)
// }

// function getAvatar(user) {
//   return user?.avatar || fallbackAvatar
// }

// function formatRole(roleKey) {
//   return String(roleKey ?? "")
//     .replaceAll("-", " ")
//     .replace(/\b\w/g, (letter) => letter.toUpperCase())
// }

// const previewUser = {
//   id: 1,
//   name: "Crate Inc",
//   roleKey: "store-manager",
//   avatar: "",
// }

// const previewMessages = [
//   {
//     id: 1,
//     senderName: "Crate Support",
//     senderRoleKey: "sales-manager",
//     senderAccountStatus: "active",
//     senderAvatar: "",
//     type: "received",
//     text: "Good morning! Your produce order is packed and ready.",
//     status: "sent",
//     createdAt: "2026-06-30T09:12:00.000Z",
//     attachments: [],
//   },
//   {
//     id: 2,
//     senderName: "Crate Inc",
//     senderRoleKey: "store-manager",
//     senderAccountStatus: "active",
//     senderAvatar: "",
//     type: "sent",
//     text: "Wonderful, thank you. Is the delivery window still 2–4 PM?",
//     status: "sent",
//     createdAt: "2026-06-30T09:14:00.000Z",
//     attachments: [],
//   },
//   {
//     id: 3,
//     senderName: "Crate Support",
//     senderRoleKey: "sales-manager",
//     senderAccountStatus: "active",
//     senderAvatar: "",
//     type: "received",
//     text: "Yes, your driver will arrive between 2:00 and 4:00 PM.",
//     status: "sent",
//     createdAt: "2026-06-30T09:15:00.000Z",
//     attachments: [],
//   },
// ]

// function MessageStatus({ status }) {
//   if (status === "failed") {
//     return (
//       <span className="inline-flex items-center text-destructive" title="Failed">
//         <CircleX className="h-3.5 w-3.5" />
//       </span>
//     )
//   }

//   if (status === "sending") {
//     return (
//       <span className="inline-flex items-center" title="Sending">
//         <Clock3 className="h-3.5 w-3.5" />
//       </span>
//     )
//   }

//   return (
//     <span className="inline-flex items-center" title="Sent">
//       <CheckCheck className="h-3.5 w-3.5" />
//     </span>
//   )
// }

// export default function Messages({ fullscreen = false }) {
//   const t = useTranslations("messages")
//   const [open, setOpen] = useState(fullscreen)
//   const [message, setMessage] = useState("")
//   const [messages, setMessages] = useState(previewMessages)
//   const [selectedFiles, setSelectedFiles] = useState([])
//   const [searchOpen, setSearchOpen] = useState(false)
//   const [searchQuery, setSearchQuery] = useState("")
//   const [clearDialogOpen, setClearDialogOpen] = useState(false)
//   const messageAreaRef = useRef(null)
//   const messageInputRef = useRef(null)
//   const searchInputRef = useRef(null)
//   const attachmentInputRef = useRef(null)
//   const cameraInputRef = useRef(null)

//   const custnmbr = localStorage.getItem("custnmbr")   
// const UserID = localStorage.getItem("UserID")   
//   useEffect(() => {
//     function handleSearch() {
//       setSearchOpen(true)
//       requestAnimationFrame(() => searchInputRef.current?.focus())
//     }

//     function handleClear() {
//       setClearDialogOpen(true)
//     }

//     window.addEventListener("aloha-messages-search", handleSearch)
//     window.addEventListener("aloha-messages-clear", handleClear)

//     return () => {
//       window.removeEventListener("aloha-messages-search", handleSearch)
//       window.removeEventListener("aloha-messages-clear", handleClear)
//     }
//   }, [])

//   useEffect(() => {
//     if (!messageAreaRef.current) return

//     messageAreaRef.current.scrollTop = messageAreaRef.current.scrollHeight
//   }, [messages, open])

//   useEffect(() => {
//     if (!messageInputRef.current) return

//     const input = messageInputRef.current
//     input.style.height = "auto"
//     input.style.height = `${Math.min(input.scrollHeight, 72)}px`
//     input.style.overflowY = input.scrollHeight > 72 ? "auto" : "hidden"
//   }, [message])

//   function confirmClearChat() {
//     setMessages([])
//     setSearchQuery("")
//     setSearchOpen(false)
//     setClearDialogOpen(false)
//   }

//   function handleSend() {
//     const text = message.trim()

//     if (!text && selectedFiles.length === 0) return

//     setMessages((currentMessages) => [...currentMessages, {
//       id: Date.now(),
//       senderId: previewUser.id,
//       senderName: previewUser.name,
//       senderRoleKey: previewUser.roleKey,
//       senderAccountStatus: "active",
//       senderAvatar: previewUser.avatar,
//       type: "sent",
//       text,
//       status: "sent",
//       createdAt: new Date().toISOString(),
//       attachments: [],
//     }])
//     setMessage("")
//     setSelectedFiles([])
//     if (attachmentInputRef.current) attachmentInputRef.current.value = ""
//     if (cameraInputRef.current) cameraInputRef.current.value = ""
//   }

//   function handleSelectedFiles(event) {
//     setSelectedFiles((files) => [...files, ...Array.from(event.target.files ?? [])])
//   }

//   function removeSelectedFile(index) {
//     setSelectedFiles((files) => files.filter((_, fileIndex) => fileIndex !== index))
//   }

//   const chatBoxClass = fullscreen
//     ? "flex h-full min-h-0 flex-col overflow-hidden bg-background "
//     : "fixed bottom-0 right-6 z-50 flex h-[620px] w-[430px] flex-col overflow-hidden rounded-t-xl border bg-background shadow-2xl"
//   const normalizedSearchQuery = searchQuery.trim().toLowerCase()
//   const visibleMessages = normalizedSearchQuery
//     ? messages.filter((item) => {
//         const text = item.text ?? ""
//         const attachmentText = (item.attachments ?? [])
//           .map((attachment) => attachment.fileName)
//           .join(" ")

//         return `${text} ${attachmentText}`
//           .toLowerCase()
//           .includes(normalizedSearchQuery)
//       })
//     : messages
//   const currentUser = previewUser
//   const loading = false
//   const loadingOlder = false
//   const error = ""
//   const clearError = ""
//   const isClearing = false

//   return (
//     <>
//       <Dialog
//         open={clearDialogOpen}
//         onOpenChange={(nextOpen) => {
//           if (!isClearing) {
//             setClearDialogOpen(nextOpen)
//           }
//         }}
//       >
//         <DialogContent showCloseButton={!isClearing}>
//           <DialogHeader>
//             <DialogTitle>Clear all chats?</DialogTitle>
//             <DialogDescription>
//               This permanently deletes every message for all users from the
//               database. This action cannot be undone.
//             </DialogDescription>
//           </DialogHeader>

//           {clearError ? (
//             <div
//               role="alert"
//               className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive"
//             >
//               {clearError}
//             </div>
//           ) : null}

//           <DialogFooter>
//             <Button
//               type="button"
//               variant="outline"
//               disabled={isClearing}
//               onClick={() => setClearDialogOpen(false)}
//             >
//               Cancel
//             </Button>
//             <Button
//               type="button"
//               variant="destructive"
//               disabled={isClearing}
//               onClick={confirmClearChat}
//             >
//               {isClearing ? (
//                 <Loader2 className="animate-spin" />
//               ) : null}
//               {isClearing ? "Clearing..." : "Confirm"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {open ? (
//         <div className={chatBoxClass}>
//           {!fullscreen && (
//             <div className="flex items-center justify-between border-b bg-muted/40 px-4 py-3">
//               <div className="flex min-w-0 items-center gap-3">
//                 <img
//                   src={getAvatar(currentUser)}
//                   alt={t("customer")}
//                   className="h-9 w-9 rounded-full object-cover"
//                 />
//                 <div className="min-w-0">
//                   <h3 className="truncate font-semibold">{t("newMessage")}</h3>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2">
//                 <Link href="/messages">
//                   <button
//                     type="button"
//                     className="rounded-md p-1 hover:bg-muted"
//                     aria-label={t("openMessagesPage")}
//                   >
//                     <Maximize2 className="h-4 w-4" />
//                   </button>
//                 </Link>

//                 <button
//                   type="button"
//                   onClick={() => setOpen(false)}
//                   className="rounded-md p-1 hover:bg-muted"
//                   aria-label={t("closeChat")}
//                 >
//                   <X className="h-5 w-5" />
//                 </button>
//               </div>
//             </div>
//           )}

//           <div
//             ref={messageAreaRef}
//             className="min-h-0 flex-1 overflow-y-auto px-2 py-3 sm:px-5 sm:py-4"
//           >
//             {searchOpen && (
//               <div className="sticky top-0 z-10 -mx-2 mb-3 border-b bg-background/95 px-2 pb-3 backdrop-blur sm:-mx-5 sm:px-5">
//                 <div className="flex min-h-10 items-center gap-2 rounded-full border bg-muted/35 px-3">
//                   <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
//                   <input
//                     ref={searchInputRef}
//                     value={searchQuery}
//                     onChange={(event) => setSearchQuery(event.target.value)}
//                     placeholder="Search messages"
//                     className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
//                   />
//                   <button
//                     type="button"
//                     className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
//                     aria-label="Close search"
//                     onClick={() => {
//                       setSearchOpen(false)
//                       setSearchQuery("")
//                     }}
//                   >
//                     <X className="h-4 w-4" />
//                   </button>
//                 </div>
//               </div>
//             )}
//             {loading ? (
//               <div className="flex h-full items-center justify-center text-muted-foreground">
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Loading messages
//               </div>
//             ) : visibleMessages.length === 0 ? (
//               <div className="flex h-full items-center justify-center px-8 text-center text-sm text-muted-foreground">
//                 {normalizedSearchQuery
//                   ? "No messages found."
//                   : "Start a team conversation between store managers and employees."}
//               </div>
//             ) : (
//               <div className="flex min-h-full flex-col">
//                 {loadingOlder && (
//                   <div className="flex justify-center pb-3 text-muted-foreground">
//                     <Loader2 className="h-4 w-4 animate-spin" />
//                   </div>
//                 )}

//                 <div className="mt-auto flex items-center gap-2 pb-4 sm:gap-3 sm:pb-5">
//                   <div className="h-px flex-1 bg-border" />
//                   <span className="text-xs font-semibold text-muted-foreground">
//                     {formatDate(visibleMessages[visibleMessages.length - 1]?.createdAt)}
//                   </span>
//                   <div className="h-px flex-1 bg-border" />
//                 </div>

//                 <div className="space-y-4 sm:space-y-5">
//                   {visibleMessages.map((item) => (
//                     <div
//                       key={item.id}
//                       className={`flex min-w-0 gap-2 sm:gap-3 ${
//                         item.type === "sent" ? "justify-end" : "items-start"
//                       }`}
//                     >
//                       {item.type === "received" && (
//                         <img
//                           src={item.senderAvatar || fallbackAvatar}
//                           alt={item.senderName || t("customer")}
//                           className="h-8 w-8 shrink-0 rounded-full object-cover sm:h-10 sm:w-10"
//                         />
//                       )}

//                       <div
//                         className={`min-w-0 max-w-[82%] sm:max-w-[520px] ${
//                           item.type === "sent"
//                             ? "rounded-2xl bg-primary px-3 py-2 text-primary-foreground sm:px-4"
//                             : "rounded-2xl bg-muted px-3 py-2 sm:px-4"
//                         }`}
//                       >
//                         {item.type !== "sent" && (
//                           <div className="mb-1 flex min-w-0 items-baseline gap-2 leading-5 justify-between">
//                             <span className="truncate text-sm font-semibold text-foreground">
//                               {item.senderName || t("customer")}
//                             </span>
//                             {item.senderAccountStatus === "removed" ? (
//                               <Badge
//                                 variant="destructive"
//                                 className="shrink-0 text-[10px]"
//                               >
//                                 Removed
//                               </Badge>
//                             ) : item.senderAccountStatus === "inactive" ? (
//                               <Badge
//                                 variant="outline"
//                                 className="shrink-0 text-[10px] text-muted-foreground"
//                               >
//                                 Inactive
//                               </Badge>
//                             ) : item.senderRoleKey ? (
//                               <span className="shrink-0 text-[11px] font-normal text-muted-foreground">
//                                 ~ {formatRole(item.senderRoleKey)}
//                               </span>
//                             ) : null}
//                           </div>
//                         )}

//                         {item.text && (
//                           <p className="whitespace-pre-line break-words text-sm leading-relaxed">
//                             {item.text}
//                           </p>
//                         )}

//                         {item.attachments?.length > 0 && (
//                           <div className="mt-2 space-y-2">
//                             {item.attachments.map((attachment) => {
//                               const isImage = attachment.mimeType?.startsWith("image/")

//                               return (
//                                 <a
//                                   key={attachment.id}
//                                   href={attachment.url}
//                                   target="_blank"
//                                   rel="noreferrer"
//                                   className={`block overflow-hidden rounded-lg border ${
//                                     item.type === "sent"
//                                       ? "border-primary-foreground/20 bg-primary-foreground/10"
//                                       : "border-border bg-background"
//                                   }`}
//                                 >
//                                   {isImage ? (
//                                     <img
//                                       src={attachment.url}
//                                       alt={attachment.fileName}
//                                       className="max-h-56 w-full object-cover"
//                                     />
//                                   ) : (
//                                     <span className="flex items-center gap-2 px-3 py-2 text-xs">
//                                       <FileText className="h-4 w-4 shrink-0" />
//                                       <span className="truncate">
//                                         {attachment.fileName}
//                                       </span>
//                                     </span>
//                                   )}
//                                 </a>
//                               )
//                             })}
//                           </div>
//                         )}

//                         <div
//                           className={`mt-1 flex items-center justify-end gap-2 text-[11px] ${
//                             item.type === "sent"
//                               ? "text-primary-foreground/70"
//                               : "text-muted-foreground"
//                           }`}
//                         >
//                           <span>
//                             {formatDate(item.createdAt)} - {formatTime(item.createdAt)}
//                           </span>
//                           {item.type === "sent" && (
//                             <MessageStatus status={item.status} />
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="shrink-0 border-t bg-background px-1.5 py-1.5 sm:px-3 sm:py-2">
//             {error && (
//               <div className="px-2 pb-2 text-xs font-medium text-destructive">
//                 {error}
//               </div>
//             )}

//             {selectedFiles.length > 0 && (
//               <div className="flex gap-2 overflow-x-auto px-2 pb-2">
//                 {selectedFiles.map((file, index) => (
//                   <button
//                     key={`${file.name}-${file.lastModified}-${index}`}
//                     type="button"
//                     onClick={() => removeSelectedFile(index)}
//                     className="flex max-w-[180px] shrink-0 items-center gap-2 rounded-full border bg-muted/60 px-3 py-1.5 text-xs"
//                     title="Remove file"
//                   >
//                     <Paperclip className="h-3.5 w-3.5 shrink-0" />
//                     <span className="truncate">{file.name}</span>
//                     <X className="h-3.5 w-3.5 shrink-0" />
//                   </button>
//                 ))}
//               </div>
//             )}

//             <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
//               <div className="flex min-h-11 min-w-0 flex-1 items-center gap-1 rounded-full border bg-muted/35 px-1.5 py-1.5 focus-within:ring-2 focus-within:ring-primary/30 sm:px-2">
//                 <button
//                   type="button"
//                   className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-8"
//                   aria-label={t("attachFile")}
//                   onClick={() => attachmentInputRef.current?.click()}
//                 >
//                   <Paperclip className="h-4 w-4 sm:h-5 sm:w-5" />
//                 </button>
//                 <input
//                   ref={attachmentInputRef}
//                   type="file"
//                   className="hidden"
//                   accept="image/jpeg,image/png,image/webp,application/pdf"
//                   multiple
//                   onChange={handleSelectedFiles}
//                 />

//                 <textarea
//                   ref={messageInputRef}
//                   value={message}
//                   onChange={(e) => setMessage(e.target.value)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" && !e.shiftKey) {
//                       e.preventDefault()
//                       handleSend()
//                     }
//                   }}
//                   placeholder={t("writeMessage")}
//                   rows={1}
//                   className="no-scrollbar min-h-8 min-w-0 flex-1 resize-none bg-transparent px-1 py-1.5 text-sm leading-5 outline-none placeholder:text-muted-foreground [overflow-wrap:anywhere]"
//                 />

//                 <button
//                   type="button"
//                   className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-8"
//                   aria-label={t("openCamera")}
//                   onClick={() => cameraInputRef.current?.click()}
//                 >
//                   <Camera className="h-4 w-4 sm:h-5 sm:w-5" />
//                 </button>
//                 <input
//                   ref={cameraInputRef}
//                   type="file"
//                   accept="image/*"
//                   capture="environment"
//                   className="hidden"
//                   onChange={handleSelectedFiles}
//                 />
//               </div>

//               <button
//                 type="button"
//                 onClick={handleSend}
//                 className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:opacity-60 sm:size-11"
//                 disabled={!message.trim() && selectedFiles.length === 0}
//                 aria-label={t("sendMessage")}
//               >
//                 <Send className="h-4 w-4 sm:h-5 sm:w-5" />
//               </button>
//             </div>
//           </div>
//         </div>
//       ) : (
//         !fullscreen && (
//           <button
//             type="button"
//             onClick={() => setOpen(true)}
//             className="fixed bottom-0 right-6 z-50 flex w-[280px] items-center justify-between rounded-t-xl border bg-background px-4 py-2 shadow-lg"
//           >
//             <div className="flex w-full items-center justify-between gap-2">
//               <div className="flex min-w-0 items-center gap-3">
//                 <img
//                   src={getAvatar(currentUser)}
//                   alt={t("avatar")}
//                   className="h-8 w-8 rounded-full object-cover"
//                 />
//                 <span className="truncate font-semibold">{t("newMessage")}</span>
//               </div>

//               <ChevronUp className="h-5 w-5 shrink-0" />
//             </div>
//           </button>
//         )
//       )}
//     </>
//   )
// }

//post only=======================================>

// "use client"

// import { useEffect, useRef, useState } from "react"
// import Link from "next/link"
// import { useTranslations } from "next-intl"
// import { useDispatch } from "react-redux"
// import {
//   Camera,
//   CheckCheck,
//   ChevronUp,
//   CircleX,
//   Clock3,
//   FileText,
//   Loader2,
//   Maximize2,
//   Paperclip,
//   Search,
//   Send,
//   X,
// } from "lucide-react"

// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"
// // Adjust this path to wherever your postSlice lives
// import { PostMessages } from "../../redux/slices/postSlice"

// const fallbackAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Crate"

// function formatTime(value) {
//   if (!value) return ""

//   return new Intl.DateTimeFormat(undefined, {
//     hour: "numeric",
//     minute: "2-digit",
//   }).format(new Date(value))
// }

// function formatDate(value) {
//   if (!value) return ""

//   const date = new Date(value)
//   const today = new Date()

//   if (date.toDateString() === today.toDateString()) return "Today"

//   return new Intl.DateTimeFormat(undefined, {
//     month: "short",
//     day: "numeric",
//   }).format(date)
// }

// function getAvatar(user) {
//   return user?.avatar || fallbackAvatar
// }

// function formatRole(roleKey) {
//   return String(roleKey ?? "")
//     .replaceAll("-", " ")
//     .replace(/\b\w/g, (letter) => letter.toUpperCase())
// }

// const previewUser = {
//   id: 1,
//   name: "Crate Inc",
//   roleKey: "store-manager",
//   avatar: "",
// }

// const previewMessages = [
//   {
//     id: 1,
//     senderName: "Crate Support",
//     senderRoleKey: "sales-manager",
//     senderAccountStatus: "active",
//     senderAvatar: "",
//     type: "received",
//     text: "Good morning! Your produce order is packed and ready.",
//     status: "sent",
//     createdAt: "2026-06-30T09:12:00.000Z",
//     attachments: [],
//   },
//   {
//     id: 2,
//     senderName: "Crate Inc",
//     senderRoleKey: "store-manager",
//     senderAccountStatus: "active",
//     senderAvatar: "",
//     type: "sent",
//     text: "Wonderful, thank you. Is the delivery window still 2–4 PM?",
//     status: "sent",
//     createdAt: "2026-06-30T09:14:00.000Z",
//     attachments: [],
//   },
//   {
//     id: 3,
//     senderName: "Crate Support",
//     senderRoleKey: "sales-manager",
//     senderAccountStatus: "active",
//     senderAvatar: "",
//     type: "received",
//     text: "Yes, your driver will arrive between 2:00 and 4:00 PM.",
//     status: "sent",
//     createdAt: "2026-06-30T09:15:00.000Z",
//     attachments: [],
//   },
// ]

// function MessageStatus({ status }) {
//   if (status === "failed") {
//     return (
//       <span className="inline-flex items-center text-destructive" title="Failed">
//         <CircleX className="h-3.5 w-3.5" />
//       </span>
//     )
//   }

//   if (status === "sending") {
//     return (
//       <span className="inline-flex items-center" title="Sending">
//         <Clock3 className="h-3.5 w-3.5" />
//       </span>
//     )
//   }

//   return (
//     <span className="inline-flex items-center" title="Sent">
//       <CheckCheck className="h-3.5 w-3.5" />
//     </span>
//   )
// }

// export default function Messages({ fullscreen = false }) {
//   const t = useTranslations("messages")
//   const dispatch = useDispatch()
//   const [open, setOpen] = useState(fullscreen)
//   const [message, setMessage] = useState("")
//   const [messages, setMessages] = useState(previewMessages)
//   const [selectedFiles, setSelectedFiles] = useState([])
//   const [searchOpen, setSearchOpen] = useState(false)
//   const [searchQuery, setSearchQuery] = useState("")
//   const [clearDialogOpen, setClearDialogOpen] = useState(false)
//   const [error, setError] = useState("")
//   const [isSending, setIsSending] = useState(false)
//   const messageAreaRef = useRef(null)
//   const messageInputRef = useRef(null)
//   const searchInputRef = useRef(null)
//   const attachmentInputRef = useRef(null)
//   const cameraInputRef = useRef(null)
//     const custnmbr = localStorage.getItem("custnmbr")
//       const userId = Number(localStorage.getItem("UserID"))
//     console.log("Login userID finding:", userId);
//   useEffect(() => {

//     function handleSearch() {
//       setSearchOpen(true)
//       requestAnimationFrame(() => searchInputRef.current?.focus())
//     }

//     function handleClear() {
//       setClearDialogOpen(true)
//     }

//     window.addEventListener("aloha-messages-search", handleSearch)
//     window.addEventListener("aloha-messages-clear", handleClear)

//     return () => {
//       window.removeEventListener("aloha-messages-search", handleSearch)
//       window.removeEventListener("aloha-messages-clear", handleClear)
//     }
//   }, [])

//   useEffect(() => {
//     if (!messageAreaRef.current) return

//     messageAreaRef.current.scrollTop = messageAreaRef.current.scrollHeight
//   }, [messages, open])

//   useEffect(() => {
//     if (!messageInputRef.current) return

//     const input = messageInputRef.current
//     input.style.height = "auto"
//     input.style.height = `${Math.min(input.scrollHeight, 72)}px`
//     input.style.overflowY = input.scrollHeight > 72 ? "auto" : "hidden"
//   }, [message])

//   function confirmClearChat() {
//     setMessages([])
//     setSearchQuery("")
//     setSearchOpen(false)
//     setClearDialogOpen(false)
//   }

//   async function handleSend() {
//     const text = message.trim()

//     // The API only accepts text, so attachment-only messages are not sent yet
//     if (!text || isSending) return

//     // Read localStorage inside the handler (not at render time) so it
//     // doesn't break server-side rendering in Next.js
 
//   const custnmbr = localStorage.getItem("custnmbr")
//   const userId = Number(localStorage.getItem("UserID")) // API expects a number
//   console.log("custnmbr:", custnmbr, "userId:", userId, "text:", text)
//     const tempId = `temp-${Date.now()}`

//     // Optimistic bubble with the "sending" clock icon
//     setMessages((currentMessages) => [
//       ...currentMessages,
//       {
//         id: tempId,
//         senderId: userId,
//         senderName: previewUser.name,
//         senderRoleKey: previewUser.roleKey,
//         senderAccountStatus: "active",
//         senderAvatar: previewUser.avatar,
//         type: "sent",
//         text,
//         status: "sending",
//         createdAt: new Date().toISOString(),
//         attachments: [],
//       },
//     ])
//     setMessage("")
//     setError("")
//     setIsSending(true)
// // return;
//     try {
//       const res = await dispatch(
//         PostMessages({
//           data: { custnmbr, userId, messageText: text },
//         })
//       ).unwrap()

//       const saved = res?.data

//       // Replace the temp bubble with the saved message (double-check icon)
//       setMessages((currentMessages) =>
//         currentMessages.map((item) =>
//           item.id === tempId
//             ? {
//                 ...item,
//                 id: saved?.messageId ?? tempId,
//                 text: saved?.messageText ?? item.text,
//                 status: "sent",
//               }
//             : item
//         )
//       )
//       setSelectedFiles([])
//       if (attachmentInputRef.current) attachmentInputRef.current.value = ""
//       if (cameraInputRef.current) cameraInputRef.current.value = ""
//     } catch (err) {
//       // Show the red failed icon on the bubble and the error above the input
//       setMessages((currentMessages) =>
//         currentMessages.map((item) =>
//           item.id === tempId ? { ...item, status: "failed" } : item
//         )
//       )
//       setError(typeof err === "string" ? err : "Failed to send message.")
//     } finally {
//       setIsSending(false)
//     }
//   }

//   function handleSelectedFiles(event) {
//     setSelectedFiles((files) => [...files, ...Array.from(event.target.files ?? [])])
//   }

//   function removeSelectedFile(index) {
//     setSelectedFiles((files) => files.filter((_, fileIndex) => fileIndex !== index))
//   }

//   const chatBoxClass = fullscreen
//     ? "flex h-full min-h-0 flex-col overflow-hidden bg-background "
//     : "fixed bottom-0 right-6 z-50 flex h-[620px] w-[430px] flex-col overflow-hidden rounded-t-xl border bg-background shadow-2xl"
//   const normalizedSearchQuery = searchQuery.trim().toLowerCase()
//   const visibleMessages = normalizedSearchQuery
//     ? messages.filter((item) => {
//         const text = item.text ?? ""
//         const attachmentText = (item.attachments ?? [])
//           .map((attachment) => attachment.fileName)
//           .join(" ")

//         return `${text} ${attachmentText}`
//           .toLowerCase()
//           .includes(normalizedSearchQuery)
//       })
//     : messages
//   const currentUser = previewUser
//   const loading = false
//   const loadingOlder = false
//   const clearError = ""
//   const isClearing = false

//   return (
//     <>
//       <Dialog
//         open={clearDialogOpen}
//         onOpenChange={(nextOpen) => {
//           if (!isClearing) {
//             setClearDialogOpen(nextOpen)
//           }
//         }}
//       >
//         <DialogContent showCloseButton={!isClearing}>
//           <DialogHeader>
//             <DialogTitle>Clear all chats?</DialogTitle>
//             <DialogDescription>
//               This permanently deletes every message for all users from the
//               database. This action cannot be undone.
//             </DialogDescription>
//           </DialogHeader>

//           {clearError ? (
//             <div
//               role="alert"
//               className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive"
//             >
//               {clearError}
//             </div>
//           ) : null}

//           <DialogFooter>
//             <Button
//               type="button"
//               variant="outline"
//               disabled={isClearing}
//               onClick={() => setClearDialogOpen(false)}
//             >
//               Cancel
//             </Button>
//             <Button
//               type="button"
//               variant="destructive"
//               disabled={isClearing}
//               onClick={confirmClearChat}
//             >
//               {isClearing ? (
//                 <Loader2 className="animate-spin" />
//               ) : null}
//               {isClearing ? "Clearing..." : "Confirm"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {open ? (
//         <div className={chatBoxClass}>
//           {!fullscreen && (
//             <div className="flex items-center justify-between border-b bg-muted/40 px-4 py-3">
//               <div className="flex min-w-0 items-center gap-3">
//                 <img
//                   src={getAvatar(currentUser)}
//                   alt={t("customer")}
//                   className="h-9 w-9 rounded-full object-cover"
//                 />
//                 <div className="min-w-0">
//                   <h3 className="truncate font-semibold">{t("newMessage")}</h3>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2">
//                 <Link href="/messages">
//                   <button
//                     type="button"
//                     className="rounded-md p-1 hover:bg-muted"
//                     aria-label={t("openMessagesPage")}
//                   >
//                     <Maximize2 className="h-4 w-4" />
//                   </button>
//                 </Link>

//                 <button
//                   type="button"
//                   onClick={() => setOpen(false)}
//                   className="rounded-md p-1 hover:bg-muted"
//                   aria-label={t("closeChat")}
//                 >
//                   <X className="h-5 w-5" />
//                 </button>
//               </div>
//             </div>
//           )}

//           <div
//             ref={messageAreaRef}
//             className="min-h-0 flex-1 overflow-y-auto px-2 py-3 sm:px-5 sm:py-4"
//           >
//             {searchOpen && (
//               <div className="sticky top-0 z-10 -mx-2 mb-3 border-b bg-background/95 px-2 pb-3 backdrop-blur sm:-mx-5 sm:px-5">
//                 <div className="flex min-h-10 items-center gap-2 rounded-full border bg-muted/35 px-3">
//                   <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
//                   <input
//                     ref={searchInputRef}
//                     value={searchQuery}
//                     onChange={(event) => setSearchQuery(event.target.value)}
//                     placeholder="Search messages"
//                     className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
//                   />
//                   <button
//                     type="button"
//                     className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
//                     aria-label="Close search"
//                     onClick={() => {
//                       setSearchOpen(false)
//                       setSearchQuery("")
//                     }}
//                   >
//                     <X className="h-4 w-4" />
//                   </button>
//                 </div>
//               </div>
//             )}
//             {loading ? (
//               <div className="flex h-full items-center justify-center text-muted-foreground">
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Loading messages
//               </div>
//             ) : visibleMessages.length === 0 ? (
//               <div className="flex h-full items-center justify-center px-8 text-center text-sm text-muted-foreground">
//                 {normalizedSearchQuery
//                   ? "No messages found."
//                   : "Start a team conversation between store managers and employees."}
//               </div>
//             ) : (
//               <div className="flex min-h-full flex-col">
//                 {loadingOlder && (
//                   <div className="flex justify-center pb-3 text-muted-foreground">
//                     <Loader2 className="h-4 w-4 animate-spin" />
//                   </div>
//                 )}

//                 <div className="mt-auto flex items-center gap-2 pb-4 sm:gap-3 sm:pb-5">
//                   <div className="h-px flex-1 bg-border" />
//                   <span className="text-xs font-semibold text-muted-foreground">
//                     {formatDate(visibleMessages[visibleMessages.length - 1]?.createdAt)}
//                   </span>
//                   <div className="h-px flex-1 bg-border" />
//                 </div>

//                 <div className="space-y-4 sm:space-y-5">
//                   {visibleMessages.map((item) => (
//                     <div
//                       key={item.id}
//                       className={`flex min-w-0 gap-2 sm:gap-3 ${
//                         item.type === "sent" ? "justify-end" : "items-start"
//                       }`}
//                     >
//                       {item.type === "received" && (
//                         <img
//                           src={item.senderAvatar || fallbackAvatar}
//                           alt={item.senderName || t("customer")}
//                           className="h-8 w-8 shrink-0 rounded-full object-cover sm:h-10 sm:w-10"
//                         />
//                       )}

//                       <div
//                         className={`min-w-0 max-w-[82%] sm:max-w-[520px] ${
//                           item.type === "sent"
//                             ? "rounded-2xl bg-primary px-3 py-2 text-primary-foreground sm:px-4"
//                             : "rounded-2xl bg-muted px-3 py-2 sm:px-4"
//                         }`}
//                       >
//                         {item.type !== "sent" && (
//                           <div className="mb-1 flex min-w-0 items-baseline gap-2 leading-5 justify-between">
//                             <span className="truncate text-sm font-semibold text-foreground">
//                               {item.senderName || t("customer")}
//                             </span>
//                             {item.senderAccountStatus === "removed" ? (
//                               <Badge
//                                 variant="destructive"
//                                 className="shrink-0 text-[10px]"
//                               >
//                                 Removed
//                               </Badge>
//                             ) : item.senderAccountStatus === "inactive" ? (
//                               <Badge
//                                 variant="outline"
//                                 className="shrink-0 text-[10px] text-muted-foreground"
//                               >
//                                 Inactive
//                               </Badge>
//                             ) : item.senderRoleKey ? (
//                               <span className="shrink-0 text-[11px] font-normal text-muted-foreground">
//                                 ~ {formatRole(item.senderRoleKey)}
//                               </span>
//                             ) : null}
//                           </div>
//                         )}

//                         {item.text && (
//                           <p className="whitespace-pre-line break-words text-sm leading-relaxed">
//                             {item.text}
//                           </p>
//                         )}

//                         {item.attachments?.length > 0 && (
//                           <div className="mt-2 space-y-2">
//                             {item.attachments.map((attachment) => {
//                               const isImage = attachment.mimeType?.startsWith("image/")

//                               return (
//                                 <a
//                                   key={attachment.id}
//                                   href={attachment.url}
//                                   target="_blank"
//                                   rel="noreferrer"
//                                   className={`block overflow-hidden rounded-lg border ${
//                                     item.type === "sent"
//                                       ? "border-primary-foreground/20 bg-primary-foreground/10"
//                                       : "border-border bg-background"
//                                   }`}
//                                 >
//                                   {isImage ? (
//                                     <img
//                                       src={attachment.url}
//                                       alt={attachment.fileName}
//                                       className="max-h-56 w-full object-cover"
//                                     />
//                                   ) : (
//                                     <span className="flex items-center gap-2 px-3 py-2 text-xs">
//                                       <FileText className="h-4 w-4 shrink-0" />
//                                       <span className="truncate">
//                                         {attachment.fileName}
//                                       </span>
//                                     </span>
//                                   )}
//                                 </a>
//                               )
//                             })}
//                           </div>
//                         )}

//                         <div
//                           className={`mt-1 flex items-center justify-end gap-2 text-[11px] ${
//                             item.type === "sent"
//                               ? "text-primary-foreground/70"
//                               : "text-muted-foreground"
//                           }`}
//                         >
//                           <span>
//                             {formatDate(item.createdAt)} - {formatTime(item.createdAt)}
//                           </span>
//                           {item.type === "sent" && (
//                             <MessageStatus status={item.status} />
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="shrink-0 border-t bg-background px-1.5 py-1.5 sm:px-3 sm:py-2">
//             {error && (
//               <div className="px-2 pb-2 text-xs font-medium text-destructive">
//                 {error}
//               </div>
//             )}

//             {selectedFiles.length > 0 && (
//               <div className="flex gap-2 overflow-x-auto px-2 pb-2">
//                 {selectedFiles.map((file, index) => (
//                   <button
//                     key={`${file.name}-${file.lastModified}-${index}`}
//                     type="button"
//                     onClick={() => removeSelectedFile(index)}
//                     className="flex max-w-[180px] shrink-0 items-center gap-2 rounded-full border bg-muted/60 px-3 py-1.5 text-xs"
//                     title="Remove file"
//                   >
//                     <Paperclip className="h-3.5 w-3.5 shrink-0" />
//                     <span className="truncate">{file.name}</span>
//                     <X className="h-3.5 w-3.5 shrink-0" />
//                   </button>
//                 ))}
//               </div>
//             )}

//             <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
//               <div className="flex min-h-11 min-w-0 flex-1 items-center gap-1 rounded-full border bg-muted/35 px-1.5 py-1.5 focus-within:ring-2 focus-within:ring-primary/30 sm:px-2">
//                 <button
//                   type="button"
//                   className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-8"
//                   aria-label={t("attachFile")}
//                   onClick={() => attachmentInputRef.current?.click()}
//                 >
//                   <Paperclip className="h-4 w-4 sm:h-5 sm:w-5" />
//                 </button>
//                 <input
//                   ref={attachmentInputRef}
//                   type="file"
//                   className="hidden"
//                   accept="image/jpeg,image/png,image/webp,application/pdf"
//                   multiple
//                   onChange={handleSelectedFiles}
//                 />

//                 <textarea
//                   ref={messageInputRef}
//                   value={message}
//                   onChange={(e) => setMessage(e.target.value)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" && !e.shiftKey) {
//                       e.preventDefault()
//                       handleSend()
//                     }
//                   }}
//                   placeholder={t("writeMessage")}
//                   rows={1}
//                   className="no-scrollbar min-h-8 min-w-0 flex-1 resize-none bg-transparent px-1 py-1.5 text-sm leading-5 outline-none placeholder:text-muted-foreground [overflow-wrap:anywhere]"
//                 />

//                 <button
//                   type="button"
//                   className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-8"
//                   aria-label={t("openCamera")}
//                   onClick={() => cameraInputRef.current?.click()}
//                 >
//                   <Camera className="h-4 w-4 sm:h-5 sm:w-5" />
//                 </button>
//                 <input
//                   ref={cameraInputRef}
//                   type="file"
//                   accept="image/*"
//                   capture="environment"
//                   className="hidden"
//                   onChange={handleSelectedFiles}
//                 />
//               </div>

//               <button
//                 type="button"
//                 onClick={handleSend}
//                 className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:opacity-60 sm:size-11"
//                 disabled={!message.trim() || isSending}
//                 aria-label={t("sendMessage")}
//               >
//                 {isSending ? (
//                   <Loader2 className="h-4 w-4 animate-spin sm:h-5 sm:w-5" />
//                 ) : (
//                   <Send className="h-4 w-4 sm:h-5 sm:w-5" />
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       ) : (
//         !fullscreen && (
//           <button
//             type="button"
//             onClick={() => setOpen(true)}
//             className="fixed bottom-0 right-6 z-50 flex w-[280px] items-center justify-between rounded-t-xl border bg-background px-4 py-2 shadow-lg"
//           >
//             <div className="flex w-full items-center justify-between gap-2">
//               <div className="flex min-w-0 items-center gap-3">
//                 <img
//                   src={getAvatar(currentUser)}
//                   alt={t("avatar")}
//                   className="h-8 w-8 rounded-full object-cover"
//                 />
//                 <span className="truncate font-semibold">{t("newMessage")}</span>
//               </div>

//               <ChevronUp className="h-5 w-5 shrink-0" />
//             </div>
//           </button>
//         )
//       )}
//     </>
//   )
// }

//both get and post=======================================>
//   "use client"

// import { useEffect, useRef, useState } from "react"
// import Link from "next/link"
// import { useTranslations } from "next-intl"
// import { useDispatch } from "react-redux"
// import {
//   Camera,
//   CheckCheck,
//   ChevronUp,
//   CircleX,
//   Clock3,
//   FileText,
//   Loader2,
//   Maximize2,
//   Paperclip,
//   Search,
//   Send,
//   X,
// } from "lucide-react"

// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"
// import { PostMessages } from "../../redux/slices/postSlice"
// import { GetMessageslist } from "../../redux/slices/getSlice"

// const fallbackAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Crate"

// function formatTime(value) {
//   if (!value) return ""

//   return new Intl.DateTimeFormat(undefined, {
//     hour: "numeric",
//     minute: "2-digit",
//   }).format(new Date(value))
// }

// function formatDate(value) {
//   if (!value) return ""

//   const date = new Date(value)
//   const today = new Date()

//   if (date.toDateString() === today.toDateString()) return "Today"

//   return new Intl.DateTimeFormat(undefined, {
//     month: "short",
//     day: "numeric",
//   }).format(date)
// }

// function getAvatar(user) {
//   return user?.avatar || fallbackAvatar
// }

// function formatRole(roleKey) {
//   return String(roleKey ?? "")
//     .replaceAll("-", " ")
//     .replace(/\b\w/g, (letter) => letter.toUpperCase())
// }

// // Map the API role code to a readable key (extend as needed)
// const roleKeyMap = {
//   O: "owner",
//   S: "store-manager",
//   T: "territory-manager",
//   E: "employee",
//   D: "department-manager",
//   A: "area-manager",
// }

// // Convert one API row into the shape the UI renders.
// // Adjust the field names here if your GET response differs.
// function mapApiMessage(row, currentUserId) {
//   return {
//     id: row.messageId,
//     senderId: row.userId,
//     senderName: row.senderName,
//     senderRoleKey:
//       roleKeyMap[row.senderRoles] ?? String(row.senderRoles ?? "").toLowerCase(),
//     senderAccountStatus: "active",
//     senderAvatar: "",
//     type: Number(row.userId) === currentUserId ? "sent" : "received",
//     text: row.messageText,
//     status: "sent",
//     createdAt: row.createdDTS,
//     attachments: [],
//   }
// }

// const previewUser = {
//   id: 1,
//   name: "Crate Inc",
//   roleKey: "store-manager",
//   avatar: "",
// }

// function MessageStatus({ status }) {
//   if (status === "failed") {
//     return (
//       <span className="inline-flex items-center text-destructive" title="Failed">
//         <CircleX className="h-3.5 w-3.5" />
//       </span>
//     )
//   }

//   if (status === "sending") {
//     return (
//       <span className="inline-flex items-center" title="Sending">
//         <Clock3 className="h-3.5 w-3.5" />
//       </span>
//     )
//   }

//   return (
//     <span className="inline-flex items-center" title="Sent">
//       <CheckCheck className="h-3.5 w-3.5" />
//     </span>
//   )
// }

// export default function Messages({ fullscreen = false }) {
//   const t = useTranslations("messages")
//   const dispatch = useDispatch()
//   const [open, setOpen] = useState(fullscreen)
//   const [message, setMessage] = useState("")
//   const [messages, setMessages] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [selectedFiles, setSelectedFiles] = useState([])
//   const [searchOpen, setSearchOpen] = useState(false)
//   const [searchQuery, setSearchQuery] = useState("")
//   const [clearDialogOpen, setClearDialogOpen] = useState(false)
//   const [error, setError] = useState("")
//   const [isSending, setIsSending] = useState(false)
//   const messageAreaRef = useRef(null)
//   const messageInputRef = useRef(null)
//   const searchInputRef = useRef(null)
//   const attachmentInputRef = useRef(null)
//   const cameraInputRef = useRef(null)

//   // ───────────── GET: load the conversation when the component mounts ─────────────
//   useEffect(() => {
//     const custnmbr = localStorage.getItem("custnmbr")
//     const currentUserId = Number(localStorage.getItem("UserID"))

//     dispatch(GetMessageslist(custnmbr))
//       .unwrap()
//       .then((list) => {
//         const sorted = [...list]
//           .sort((a, b) => new Date(a.createdDTS) - new Date(b.createdDTS))
//           .map((row) => mapApiMessage(row, currentUserId))

//         setMessages(sorted)
//       })
//       .catch((err) => {
//         setError(
//           typeof err === "string"
//             ? err
//             : err?.message || "Failed to load messages."
//         )
//       })
//       .finally(() => setLoading(false))
//   }, [dispatch])

//   useEffect(() => {
//     function handleSearch() {
//       setSearchOpen(true)
//       requestAnimationFrame(() => searchInputRef.current?.focus())
//     }

//     function handleClear() {
//       setClearDialogOpen(true)
//     }

//     window.addEventListener("aloha-messages-search", handleSearch)
//     window.addEventListener("aloha-messages-clear", handleClear)

//     return () => {
//       window.removeEventListener("aloha-messages-search", handleSearch)
//       window.removeEventListener("aloha-messages-clear", handleClear)
//     }
//   }, [])

//   useEffect(() => {
//     if (!messageAreaRef.current) return

//     messageAreaRef.current.scrollTop = messageAreaRef.current.scrollHeight
//   }, [messages, open, loading])

//   useEffect(() => {
//     if (!messageInputRef.current) return

//     const input = messageInputRef.current
//     input.style.height = "auto"
//     input.style.height = `${Math.min(input.scrollHeight, 72)}px`
//     input.style.overflowY = input.scrollHeight > 72 ? "auto" : "hidden"
//   }, [message])

//   function confirmClearChat() {
//     setMessages([])
//     setSearchQuery("")
//     setSearchOpen(false)
//     setClearDialogOpen(false)
//   }

//   // ───────────── POST: send a message ─────────────
//   async function handleSend() {
//     const text = message.trim()

//     // The API only accepts text, so attachment-only messages are not sent
//     if (!text || isSending) return

//     // Read localStorage inside the handler so it never runs during SSR
//     const custnmbr = localStorage.getItem("custnmbr")
//     const userId = Number(localStorage.getItem("UserID")) // API expects a number
//     const senderName = localStorage.getItem("name") || previewUser.name

//     const tempId = `temp-${Date.now()}`

//     // Optimistic bubble with the "sending" clock icon
//     setMessages((currentMessages) => [
//       ...currentMessages,
//       {
//         id: tempId,
//         senderId: userId,
//         senderName,
//         senderRoleKey: previewUser.roleKey,
//         senderAccountStatus: "active",
//         senderAvatar: previewUser.avatar,
//         type: "sent",
//         text,
//         status: "sending",
//         createdAt: new Date().toISOString(),
//         attachments: [],
//       },
//     ])
//     setMessage("")
//     setError("")
//     setIsSending(true)

//     try {
//       const res = await dispatch(
//         PostMessages({
//           data: { custnmbr, userId, messageText: text },
//         })
//       ).unwrap()
// dispatch(GetMessageslist(custnmbr))
//       const saved = res?.data

//       // Replace the temp bubble with the saved message (double-check icon)
//       setMessages((currentMessages) =>
//         currentMessages.map((item) =>
//           item.id === tempId
//             ? {
//                 ...item,
//                 id: saved?.messageId ?? tempId,
//                 text: saved?.messageText ?? item.text,
//                 status: "sent",
//               }
//             : item
//         )
//       )
//       setSelectedFiles([])
//       if (attachmentInputRef.current) attachmentInputRef.current.value = ""
//       if (cameraInputRef.current) cameraInputRef.current.value = ""
//     } catch (err) {
//       // Red failed icon on the bubble, error text above the input
//       setMessages((currentMessages) =>
//         currentMessages.map((item) =>
//           item.id === tempId ? { ...item, status: "failed" } : item
//         )
//       )
//       setError(typeof err === "string" ? err : "Failed to send message.")
//     } finally {
//       setIsSending(false)
//     }
//   }

//   function handleSelectedFiles(event) {
//     setSelectedFiles((files) => [...files, ...Array.from(event.target.files ?? [])])
//   }

//   function removeSelectedFile(index) {
//     setSelectedFiles((files) => files.filter((_, fileIndex) => fileIndex !== index))
//   }

//   const chatBoxClass = fullscreen
//     ? "flex h-full min-h-0 flex-col overflow-hidden bg-background "
//     : "fixed bottom-0 right-6 z-50 flex h-[620px] w-[430px] flex-col overflow-hidden rounded-t-xl border bg-background shadow-2xl"
//   const normalizedSearchQuery = searchQuery.trim().toLowerCase()
//   const visibleMessages = normalizedSearchQuery
//     ? messages.filter((item) => {
//         const text = item.text ?? ""
//         const attachmentText = (item.attachments ?? [])
//           .map((attachment) => attachment.fileName)
//           .join(" ")

//         return `${text} ${attachmentText}`
//           .toLowerCase()
//           .includes(normalizedSearchQuery)
//       })
//     : messages
//   const currentUser = previewUser
//   const loadingOlder = false
//   const clearError = ""
//   const isClearing = false

//   return (
//     <>
//       <Dialog
//         open={clearDialogOpen}
//         onOpenChange={(nextOpen) => {
//           if (!isClearing) {
//             setClearDialogOpen(nextOpen)
//           }
//         }}
//       >
//         <DialogContent showCloseButton={!isClearing}>
//           <DialogHeader>
//             <DialogTitle>Clear all chats?</DialogTitle>
//             <DialogDescription>
//               This permanently deletes every message for all users from the
//               database. This action cannot be undone.
//             </DialogDescription>
//           </DialogHeader>

//           {clearError ? (
//             <div
//               role="alert"
//               className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive"
//             >
//               {clearError}
//             </div>
//           ) : null}

//           <DialogFooter>
//             <Button
//               type="button"
//               variant="outline"
//               disabled={isClearing}
//               onClick={() => setClearDialogOpen(false)}
//             >
//               Cancel
//             </Button>
//             <Button
//               type="button"
//               variant="destructive"
//               disabled={isClearing}
//               onClick={confirmClearChat}
//             >
//               {isClearing ? (
//                 <Loader2 className="animate-spin" />
//               ) : null}
//               {isClearing ? "Clearing..." : "Confirm"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {open ? (
//         <div className={chatBoxClass}>
//           {!fullscreen && (
//             <div className="flex items-center justify-between border-b bg-muted/40 px-4 py-3">
//               <div className="flex min-w-0 items-center gap-3">
//                 <img
//                   src={getAvatar(currentUser)}
//                   alt={t("customer")}
//                   className="h-9 w-9 rounded-full object-cover"
//                 />
//                 <div className="min-w-0">
//                   <h3 className="truncate font-semibold">{t("newMessage")}</h3>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2">
//                 <Link href="/messages">
//                   <button
//                     type="button"
//                     className="rounded-md p-1 hover:bg-muted"
//                     aria-label={t("openMessagesPage")}
//                   >
//                     <Maximize2 className="h-4 w-4" />
//                   </button>
//                 </Link>

//                 <button
//                   type="button"
//                   onClick={() => setOpen(false)}
//                   className="rounded-md p-1 hover:bg-muted"
//                   aria-label={t("closeChat")}
//                 >
//                   <X className="h-5 w-5" />
//                 </button>
//               </div>
//             </div>
//           )}

//           <div
//             ref={messageAreaRef}
//             className="min-h-0 flex-1 overflow-y-auto px-2 py-3 sm:px-5 sm:py-4"
//           >
//             {searchOpen && (
//               <div className="sticky top-0 z-10 -mx-2 mb-3 border-b bg-background/95 px-2 pb-3 backdrop-blur sm:-mx-5 sm:px-5">
//                 <div className="flex min-h-10 items-center gap-2 rounded-full border bg-muted/35 px-3">
//                   <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
//                   <input
//                     ref={searchInputRef}
//                     value={searchQuery}
//                     onChange={(event) => setSearchQuery(event.target.value)}
//                     placeholder="Search messages"
//                     className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
//                   />
//                   <button
//                     type="button"
//                     className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
//                     aria-label="Close search"
//                     onClick={() => {
//                       setSearchOpen(false)
//                       setSearchQuery("")
//                     }}
//                   >
//                     <X className="h-4 w-4" />
//                   </button>
//                 </div>
//               </div>
//             )}
//             {loading ? (
//               <div className="flex h-full items-center justify-center text-muted-foreground">
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Loading messages
//               </div>
//             ) : visibleMessages.length === 0 ? (
//               <div className="flex h-full items-center justify-center px-8 text-center text-sm text-muted-foreground">
//                 {normalizedSearchQuery
//                   ? "No messages found."
//                   : "Start a team conversation between store managers and employees."}
//               </div>
//             ) : (
//               <div className="flex min-h-full flex-col">
//                 {loadingOlder && (
//                   <div className="flex justify-center pb-3 text-muted-foreground">
//                     <Loader2 className="h-4 w-4 animate-spin" />
//                   </div>
//                 )}

//                 <div className="mt-auto flex items-center gap-2 pb-4 sm:gap-3 sm:pb-5">
//                   <div className="h-px flex-1 bg-border" />
//                   <span className="text-xs font-semibold text-muted-foreground">
//                     {formatDate(visibleMessages[visibleMessages.length - 1]?.createdAt)}
//                   </span>
//                   <div className="h-px flex-1 bg-border" />
//                 </div>

//                 <div className="space-y-4 sm:space-y-5">
//                   {visibleMessages.map((item) => (
//                     <div
//                       key={item.id}
//                       className={`flex min-w-0 gap-2 sm:gap-3 ${
//                         item.type === "sent" ? "justify-end" : "items-start"
//                       }`}
//                     >
//                       {item.type === "received" && (
//                         <img
//                           src={item.senderAvatar || fallbackAvatar}
//                           alt={item.senderName || t("customer")}
//                           className="h-8 w-8 shrink-0 rounded-full object-cover sm:h-10 sm:w-10"
//                         />
//                       )}

//                       <div
//                         className={`min-w-0 max-w-[82%] sm:max-w-[520px] ${
//                           item.type === "sent"
//                             ? "rounded-2xl bg-primary px-3 py-2 text-primary-foreground sm:px-4"
//                             : "rounded-2xl bg-muted px-3 py-2 sm:px-4"
//                         }`}
//                       >
//                         {item.type !== "sent" && (
//                           <div className="mb-1 flex min-w-0 items-baseline gap-2 leading-5 justify-between">
//                             <span className="truncate text-sm font-semibold text-foreground">
//                               {item.senderName || t("customer")}
//                             </span>
//                             {item.senderAccountStatus === "removed" ? (
//                               <Badge
//                                 variant="destructive"
//                                 className="shrink-0 text-[10px]"
//                               >
//                                 Removed
//                               </Badge>
//                             ) : item.senderAccountStatus === "inactive" ? (
//                               <Badge
//                                 variant="outline"
//                                 className="shrink-0 text-[10px] text-muted-foreground"
//                               >
//                                 Inactive
//                               </Badge>
//                             ) : item.senderRoleKey ? (
//                               <span className="shrink-0 text-[11px] font-normal text-muted-foreground">
//                                 ~ {formatRole(item.senderRoleKey)}
//                               </span>
//                             ) : null}
//                           </div>
//                         )}

//                         {item.text && (
//                           <p className="whitespace-pre-line break-words text-sm leading-relaxed">
//                             {item.text}
//                           </p>
//                         )}

//                         {item.attachments?.length > 0 && (
//                           <div className="mt-2 space-y-2">
//                             {item.attachments.map((attachment) => {
//                               const isImage = attachment.mimeType?.startsWith("image/")

//                               return (
//                                 <a
//                                   key={attachment.id}
//                                   href={attachment.url}
//                                   target="_blank"
//                                   rel="noreferrer"
//                                   className={`block overflow-hidden rounded-lg border ${
//                                     item.type === "sent"
//                                       ? "border-primary-foreground/20 bg-primary-foreground/10"
//                                       : "border-border bg-background"
//                                   }`}
//                                 >
//                                   {isImage ? (
//                                     <img
//                                       src={attachment.url}
//                                       alt={attachment.fileName}
//                                       className="max-h-56 w-full object-cover"
//                                     />
//                                   ) : (
//                                     <span className="flex items-center gap-2 px-3 py-2 text-xs">
//                                       <FileText className="h-4 w-4 shrink-0" />
//                                       <span className="truncate">
//                                         {attachment.fileName}
//                                       </span>
//                                     </span>
//                                   )}
//                                 </a>
//                               )
//                             })}
//                           </div>
//                         )}

//                         <div
//                           className={`mt-1 flex items-center justify-end gap-2 text-[11px] ${
//                             item.type === "sent"
//                               ? "text-primary-foreground/70"
//                               : "text-muted-foreground"
//                           }`}
//                         >
//                           <span>
//                             {formatDate(item.createdAt)} - {formatTime(item.createdAt)}
//                           </span>
//                           {item.type === "sent" && (
//                             <MessageStatus status={item.status} />
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="shrink-0 border-t bg-background px-1.5 py-1.5 sm:px-3 sm:py-2">
//             {error && (
//               <div className="px-2 pb-2 text-xs font-medium text-destructive">
//                 {error}
//               </div>
//             )}

//             {selectedFiles.length > 0 && (
//               <div className="flex gap-2 overflow-x-auto px-2 pb-2">
//                 {selectedFiles.map((file, index) => (
//                   <button
//                     key={`${file.name}-${file.lastModified}-${index}`}
//                     type="button"
//                     onClick={() => removeSelectedFile(index)}
//                     className="flex max-w-[180px] shrink-0 items-center gap-2 rounded-full border bg-muted/60 px-3 py-1.5 text-xs"
//                     title="Remove file"
//                   >
//                     <Paperclip className="h-3.5 w-3.5 shrink-0" />
//                     <span className="truncate">{file.name}</span>
//                     <X className="h-3.5 w-3.5 shrink-0" />
//                   </button>
//                 ))}
//               </div>
//             )}

//             <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
//               <div className="flex min-h-11 min-w-0 flex-1 items-center gap-1 rounded-full border bg-muted/35 px-1.5 py-1.5 focus-within:ring-2 focus-within:ring-primary/30 sm:px-2">
//                 <button
//                   type="button"
//                   className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-8"
//                   aria-label={t("attachFile")}
//                   onClick={() => attachmentInputRef.current?.click()}
//                 >
//                   <Paperclip className="h-4 w-4 sm:h-5 sm:w-5" />
//                 </button>
//                 <input
//                   ref={attachmentInputRef}
//                   type="file"
//                   className="hidden"
//                   accept="image/jpeg,image/png,image/webp,application/pdf"
//                   multiple
//                   onChange={handleSelectedFiles}
//                 />

//                 <textarea
//                   ref={messageInputRef}
//                   value={message}
//                   onChange={(e) => setMessage(e.target.value)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" && !e.shiftKey) {
//                       e.preventDefault()
//                       handleSend()
//                     }
//                   }}
//                   placeholder={t("writeMessage")}
//                   rows={1}
//                   className="no-scrollbar min-h-8 min-w-0 flex-1 resize-none bg-transparent px-1 py-1.5 text-sm leading-5 outline-none placeholder:text-muted-foreground [overflow-wrap:anywhere]"
//                 />

//                 <button
//                   type="button"
//                   className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-8"
//                   aria-label={t("openCamera")}
//                   onClick={() => cameraInputRef.current?.click()}
//                 >
//                   <Camera className="h-4 w-4 sm:h-5 sm:w-5" />
//                 </button>
//                 <input
//                   ref={cameraInputRef}
//                   type="file"
//                   accept="image/*"
//                   capture="environment"
//                   className="hidden"
//                   onChange={handleSelectedFiles}
//                 />
//               </div>

//               <button
//                 type="button"
//                 onClick={handleSend}
//                 className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:opacity-60 sm:size-11"
//                 disabled={!message.trim() || isSending}
//                 aria-label={t("sendMessage")}
//               >
//                 {isSending ? (
//                   <Loader2 className="h-4 w-4 animate-spin sm:h-5 sm:w-5" />
//                 ) : (
//                   <Send className="h-4 w-4 sm:h-5 sm:w-5" />
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       ) : (
//         !fullscreen && (
//           <button
//             type="button"
//             onClick={() => setOpen(true)}
//             className="fixed bottom-0 right-6 z-50 flex w-[280px] items-center justify-between rounded-t-xl border bg-background px-4 py-2 shadow-lg"
//           >
//             <div className="flex w-full items-center justify-between gap-2">
//               <div className="flex min-w-0 items-center gap-3">
//                 <img
//                   src={getAvatar(currentUser)}
//                   alt={t("avatar")}
//                   className="h-8 w-8 rounded-full object-cover"
//                 />
//                 <span className="truncate font-semibold">{t("newMessage")}</span>
//               </div>

//               <ChevronUp className="h-5 w-5 shrink-0" />
//             </div>
//           </button>
//         )
//       )}
//     </>
//   )
// }

// //realtime sync for messages =============>
//   "use client"

// import { useCallback, useEffect, useRef, useState } from "react"
// import Link from "next/link"
// import { useTranslations } from "next-intl"
// import { useDispatch } from "react-redux"
// import {
//   Camera,
//   CheckCheck,
//   ChevronUp,
//   CircleX,
//   Clock3,
//   FileText,
//   Loader2,
//   Maximize2,
//   Paperclip,
//   Search,
//   Send,
//   X,
// } from "lucide-react"

// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { LoadingState } from "@/components/ui/loading-state"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"
// import { PostMessages } from "../../redux/slices/postSlice"
// import { GetMessageslist } from "../../redux/slices/getSlice"

// const fallbackAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Crate"

// // How often to check for new messages (ms)
// const POLL_INTERVAL = 1000

// function formatTime(value) {
//   if (!value) return ""

//   return new Intl.DateTimeFormat(undefined, {
//     hour: "numeric",
//     minute: "2-digit",
//   }).format(new Date(value))
// }

// function formatDate(value) {
//   if (!value) return ""

//   const date = new Date(value)
//   const today = new Date()

//   if (date.toDateString() === today.toDateString()) return "Today"

//   return new Intl.DateTimeFormat(undefined, {
//     month: "short",
//     day: "numeric",
//   }).format(date)
// }

// function getAvatar(user) {
//   return user?.avatar || fallbackAvatar
// }

// function formatRole(roleKey) {
//   return String(roleKey ?? "")
//     .replaceAll("-", " ")
//     .replace(/\b\w/g, (letter) => letter.toUpperCase())
// }

// // Map the API role code to a readable key (extend as needed)
// const roleKeyMap = {
//   O: "owner",
//   S: "store-manager",
//   T: "territory-manager",
//   E: "employee",
//   D: "department-manager",
//   A: "area-manager",
// }

// // Convert one API row into the shape the UI renders.
// // Adjust the field names here if your GET response differs.
// function mapApiMessage(row, currentUserId) {
//   return {
//     id: row.messageId,
//     senderId: row.userId,
//     senderName: row.senderName,
//     senderRoleKey:
//       roleKeyMap[row.senderRoles] ?? String(row.senderRoles ?? "").toLowerCase(),
//     senderAccountStatus: "active",
//     senderAvatar: "",
//     type: Number(row.userId) === currentUserId ? "sent" : "received",
//     text: row.messageText,
//     status: "sent",
//     createdAt: row.createdDTS,
//     attachments: [],
//   }
// }

// const previewUser = {
//   id: 1,
//   name: "Crate Inc",
//   roleKey: "store-manager",
//   avatar: "",
// }

// function MessageStatus({ status }) {
//   if (status === "failed") {
//     return (
//       <span className="inline-flex items-center text-destructive" title="Failed">
//         <CircleX className="h-3.5 w-3.5" />
//       </span>
//     )
//   }

//   if (status === "sending") {
//     return (
//       <span className="inline-flex items-center" title="Sending">
//         <Clock3 className="h-3.5 w-3.5" />
//       </span>
//     )
//   }

//   return (
//     <span className="inline-flex items-center" title="Sent">
//       <CheckCheck className="h-3.5 w-3.5" />
//     </span>
//   )
// }

// export default function Messages({ fullscreen = false }) {
//   const t = useTranslations("messages")
//   const dispatch = useDispatch()
//   const [open, setOpen] = useState(fullscreen)
//   const [message, setMessage] = useState("")
//   const [messages, setMessages] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [selectedFiles, setSelectedFiles] = useState([])
//   const [searchOpen, setSearchOpen] = useState(false)
//   const [searchQuery, setSearchQuery] = useState("")
//   const [clearDialogOpen, setClearDialogOpen] = useState(false)
//   const [error, setError] = useState("")
//   const [isSending, setIsSending] = useState(false)
//   const messageAreaRef = useRef(null)
//   const messageInputRef = useRef(null)
//   const searchInputRef = useRef(null)
//   const attachmentInputRef = useRef(null)
//   const cameraInputRef = useRef(null)
//   const isFetchingRef = useRef(false) // prevents overlapping GET calls
//   const stickToBottomRef = useRef(true) // true while the user is near the bottom

//   // ───────────── GET: reusable loader (mount, after POST, polling) ─────────────
//   const loadMessages = useCallback(
//     async (showLoader = false) => {
//       if (isFetchingRef.current) return
//       isFetchingRef.current = true

//       const custnmbr = localStorage.getItem("custnmbr")
//       const currentUserId = Number(localStorage.getItem("UserID"))

//       try {
//         const list = await dispatch(GetMessageslist(custnmbr)).unwrap()

//         const fetched = (Array.isArray(list) ? [...list] : [])
//           .sort((a, b) => new Date(a.createdDTS) - new Date(b.createdDTS))
//           .map((row) => mapApiMessage(row, currentUserId))

//         setMessages((current) => {
//           // keep local bubbles that are still sending or failed
//           const pending = current.filter(
//             (m) => m.status === "sending" || m.status === "failed"
//           )
//           const merged = [...fetched, ...pending]

//           // skip the re-render if nothing changed
//           const same =
//             current.length === merged.length &&
//             current.every(
//               (m, i) =>
//                 m.id === merged[i].id &&
//                 m.text === merged[i].text &&
//                 m.status === merged[i].status
//             )

//           return same ? current : merged
//         })
//       } catch (err) {
//         // Only show load errors for the first load, not for every poll
//         if (showLoader) {
//           setError(
//             typeof err === "string"
//               ? err
//               : err?.message || "Failed to load messages."
//           )
//         }
//       } finally {
//         isFetchingRef.current = false
//         if (showLoader) setLoading(false)
//       }
//     },
//     [dispatch]
//   )

//   // Initial load
//   useEffect(() => {
//     loadMessages(true)
//   }, [loadMessages])

//   // Polling for "real-time" updates (only while the tab is visible)
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (!document.hidden) loadMessages()
//     }, POLL_INTERVAL)

//     // Refresh immediately when the user comes back to the tab
//     function handleVisibility() {
//       if (!document.hidden) loadMessages()
//     }
//     document.addEventListener("visibilitychange", handleVisibility)

//     return () => {
//       clearInterval(interval)
//       document.removeEventListener("visibilitychange", handleVisibility)
//     }
//   }, [loadMessages])

//   useEffect(() => {
//     function handleSearch() {
//       setSearchOpen(true)
//       requestAnimationFrame(() => searchInputRef.current?.focus())
//     }

//     function handleClear() {
//       setClearDialogOpen(true)
//     }

//     window.addEventListener("aloha-messages-search", handleSearch)
//     window.addEventListener("aloha-messages-clear", handleClear)

//     return () => {
//       window.removeEventListener("aloha-messages-search", handleSearch)
//       window.removeEventListener("aloha-messages-clear", handleClear)
//     }
//   }, [])

//   // Track whether the user is near the bottom of the list
//   function handleMessageAreaScroll() {
//     const el = messageAreaRef.current
//     if (!el) return

//     stickToBottomRef.current =
//       el.scrollHeight - el.scrollTop - el.clientHeight < 80
//   }

//   // Auto-scroll only when the user is already at the bottom
//   useEffect(() => {
//     if (!messageAreaRef.current) return
//     if (!stickToBottomRef.current) return

//     messageAreaRef.current.scrollTop = messageAreaRef.current.scrollHeight
//   }, [messages, open, loading])

//   useEffect(() => {
//     if (!messageInputRef.current) return

//     const input = messageInputRef.current
//     input.style.height = "auto"
//     input.style.height = `${Math.min(input.scrollHeight, 72)}px`
//     input.style.overflowY = input.scrollHeight > 72 ? "auto" : "hidden"
//   }, [message])

//   function confirmClearChat() {
//     // NOTE: this only clears local state. Add a delete API call here if the
//     // chat should really be removed from the database, otherwise the next
//     // poll will bring the messages back.
//     setMessages([])
//     setSearchQuery("")
//     setSearchOpen(false)
//     setClearDialogOpen(false)
//   }

//   // ───────────── POST: send a message, then refresh from the server ─────────────
//   async function handleSend() {
//     const text = message.trim()

//     // The API only accepts text, so attachment-only messages are not sent
//     if (!text || isSending) return

//     // Read localStorage inside the handler so it never runs during SSR
//     const custnmbr = localStorage.getItem("custnmbr")
//     const userId = Number(localStorage.getItem("UserID")) // API expects a number
//     const senderName = localStorage.getItem("name") || previewUser.name

//     const tempId = `temp-${Date.now()}`

//     // Always jump to the bottom after the user sends a message
//     stickToBottomRef.current = true

//     // Optimistic bubble with the "sending" clock icon
//     setMessages((currentMessages) => [
//       ...currentMessages,
//       {
//         id: tempId,
//         senderId: userId,
//         senderName,
//         senderRoleKey: previewUser.roleKey,
//         senderAccountStatus: "active",
//         senderAvatar: previewUser.avatar,
//         type: "sent",
//         text,
//         status: "sending",
//         createdAt: new Date().toISOString(),
//         attachments: [],
//       },
//     ])
//     setMessage("")
//     setError("")
//     setIsSending(true)

//     try {
//       await dispatch(
//         PostMessages({
//           data: { custnmbr, userId, messageText: text },
//         })
//       ).unwrap()

//       // Mark the optimistic bubble as sent (double-check icon)
//       setMessages((currentMessages) =>
//         currentMessages.map((item) =>
//           item.id === tempId ? { ...item, status: "sent" } : item
//         )
//       )

//       setSelectedFiles([])
//       if (attachmentInputRef.current) attachmentInputRef.current.value = ""
//       if (cameraInputRef.current) cameraInputRef.current.value = ""
//     } catch (err) {
//       // Red failed icon on the bubble, error text above the input
//       setMessages((currentMessages) =>
//         currentMessages.map((item) =>
//           item.id === tempId ? { ...item, status: "failed" } : item
//         )
//       )
//       setError(typeof err === "string" ? err : "Failed to send message.")
//       setIsSending(false)
//       return
//     }

//     setIsSending(false)

//     // POST done -> call GET again and show the latest list from the server.
//     // The fetched list contains the saved message with its real messageId,
//     // so it replaces the temporary bubble.
//     await loadMessages()
//   }

//   function handleSelectedFiles(event) {
//     setSelectedFiles((files) => [...files, ...Array.from(event.target.files ?? [])])
//   }

//   function removeSelectedFile(index) {
//     setSelectedFiles((files) => files.filter((_, fileIndex) => fileIndex !== index))
//   }

//   const chatBoxClass = fullscreen
//     ? "flex h-full min-h-0 flex-col overflow-hidden bg-background "
//     : "fixed bottom-0 right-6 z-50 flex h-[620px] w-[430px] flex-col overflow-hidden rounded-t-xl border bg-background shadow-2xl"
//   const normalizedSearchQuery = searchQuery.trim().toLowerCase()
//   const visibleMessages = normalizedSearchQuery
//     ? messages.filter((item) => {
//         const text = item.text ?? ""
//         const attachmentText = (item.attachments ?? [])
//           .map((attachment) => attachment.fileName)
//           .join(" ")

//         return `${text} ${attachmentText}`
//           .toLowerCase()
//           .includes(normalizedSearchQuery)
//       })
//     : messages
//   const currentUser = previewUser
//   const loadingOlder = false
//   const clearError = ""
//   const isClearing = false

//   return (
//     <>
//       <Dialog
//         open={clearDialogOpen}
//         onOpenChange={(nextOpen) => {
//           if (!isClearing) {
//             setClearDialogOpen(nextOpen)
//           }
//         }}
//       >
//         <DialogContent showCloseButton={!isClearing}>
//           <DialogHeader>
//             <DialogTitle>Clear all chats?</DialogTitle>
//             <DialogDescription>
//               This permanently deletes every message for all users from the
//               database. This action cannot be undone.
//             </DialogDescription>
//           </DialogHeader>

//           {clearError ? (
//             <div
//               role="alert"
//               className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive"
//             >
//               {clearError}
//             </div>
//           ) : null}

//           <DialogFooter>
//             <Button
//               type="button"
//               variant="outline"
//               disabled={isClearing}
//               onClick={() => setClearDialogOpen(false)}
//             >
//               Cancel
//             </Button>
//             <Button
//               type="button"
//               variant="destructive"
//               disabled={isClearing}
//               onClick={confirmClearChat}
//             >
//               {isClearing ? (
//                 <Loader2 className="animate-spin" />
//               ) : null}
//               {isClearing ? "Clearing..." : "Confirm"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {open ? (
//         <div className={chatBoxClass}>
//           {!fullscreen && (
//             <div className="flex items-center justify-between border-b bg-muted/40 px-4 py-3">
//               <div className="flex min-w-0 items-center gap-3">
//                 <img
//                   src={getAvatar(currentUser)}
//                   alt={t("customer")}
//                   className="h-9 w-9 rounded-full object-cover"
//                 />
//                 <div className="min-w-0">
//                   <h3 className="truncate font-semibold">{t("newMessage")}</h3>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2">
//                 <Link href="/messages">
//                   <button
//                     type="button"
//                     className="rounded-md p-1 hover:bg-muted"
//                     aria-label={t("openMessagesPage")}
//                   >
//                     <Maximize2 className="h-4 w-4" />
//                   </button>
//                 </Link>

//                 <button
//                   type="button"
//                   onClick={() => setOpen(false)}
//                   className="rounded-md p-1 hover:bg-muted"
//                   aria-label={t("closeChat")}
//                 >
//                   <X className="h-5 w-5" />
//                 </button>
//               </div>
//             </div>
//           )}

//           <div
//             ref={messageAreaRef}
//             onScroll={handleMessageAreaScroll}
//             className={`min-h-0 flex-1 overflow-y-auto px-2 py-3 sm:px-5 sm:py-4 ${loading ? "flex flex-col" : ""}`}
//           >
//             {searchOpen && (
//               <div className="sticky top-0 z-10 -mx-2 mb-3 border-b bg-background/95 px-2 pb-3 backdrop-blur sm:-mx-5 sm:px-5">
//                 <div className="flex min-h-10 items-center gap-2 rounded-full border bg-muted/35 px-3">
//                   <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
//                   <input
//                     ref={searchInputRef}
//                     value={searchQuery}
//                     onChange={(event) => setSearchQuery(event.target.value)}
//                     placeholder="Search messages"
//                     className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
//                   />
//                   <button
//                     type="button"
//                     className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
//                     aria-label="Close search"
//                     onClick={() => {
//                       setSearchOpen(false)
//                       setSearchQuery("")
//                     }}
//                   >
//                     <X className="h-4 w-4" />
//                   </button>
//                 </div>
//               </div>
//             )}
//             {loading ? (
//               <LoadingState className="flex-1">Loading messages...</LoadingState>
//             ) : visibleMessages.length === 0 ? (
//               <div className="flex h-full items-center justify-center px-8 text-center text-sm text-muted-foreground">
//                 {normalizedSearchQuery
//                   ? "No messages found."
//                   : "Start a team conversation between store managers and employees."}
//               </div>
//             ) : (
//               <div className="flex min-h-full flex-col">
//                 {loadingOlder && (
//                   <div className="flex justify-center pb-3 text-muted-foreground">
//                     <Loader2 className="h-4 w-4 animate-spin" />
//                   </div>
//                 )}

//                 <div className="mt-auto flex items-center gap-2 pb-4 sm:gap-3 sm:pb-5">
//                   <div className="h-px flex-1 bg-border" />
//                   <span className="text-xs font-semibold text-muted-foreground">
//                     {formatDate(visibleMessages[visibleMessages.length - 1]?.createdAt)}
//                   </span>
//                   <div className="h-px flex-1 bg-border" />
//                 </div>

//                 <div className="space-y-4 sm:space-y-5">
//                   {visibleMessages.map((item) => (
//                     <div
//                       key={item.id}
//                       className={`flex min-w-0 gap-2 sm:gap-3 ${
//                         item.type === "sent" ? "justify-end" : "items-start"
//                       }`}
//                     >
//                       {item.type === "received" && (
//                         <img
//                           src={item.senderAvatar || fallbackAvatar}
//                           alt={item.senderName || t("customer")}
//                           className="h-8 w-8 shrink-0 rounded-full object-cover sm:h-10 sm:w-10"
//                         />
//                       )}

//                       <div
//                         className={`min-w-0 max-w-[82%] sm:max-w-[520px] ${
//                           item.type === "sent"
//                             ? "rounded-2xl bg-primary px-3 py-2 text-primary-foreground sm:px-4"
//                             : "rounded-2xl bg-muted px-3 py-2 sm:px-4"
//                         }`}
//                       >
//                         {item.type !== "sent" && (
//                           <div className="mb-1 flex min-w-0 items-baseline gap-2 leading-5 justify-between">
//                             <span className="truncate text-sm font-semibold text-foreground">
//                               {item.senderName || t("customer")}
//                             </span>
//                             {item.senderAccountStatus === "removed" ? (
//                               <Badge
//                                 variant="destructive"
//                                 className="shrink-0 text-[10px]"
//                               >
//                                 Removed
//                               </Badge>
//                             ) : item.senderAccountStatus === "inactive" ? (
//                               <Badge
//                                 variant="outline"
//                                 className="shrink-0 text-[10px] text-muted-foreground"
//                               >
//                                 Inactive
//                               </Badge>
//                             ) : item.senderRoleKey ? (
//                               <span className="shrink-0 text-[11px] font-normal text-muted-foreground">
//                                 ~ {formatRole(item.senderRoleKey)}
//                               </span>
//                             ) : null}
//                           </div>
//                         )}

//                         {item.text && (
//                           <p className="whitespace-pre-line break-words text-sm leading-relaxed">
//                             {item.text}
//                           </p>
//                         )}

//                         {item.attachments?.length > 0 && (
//                           <div className="mt-2 space-y-2">
//                             {item.attachments.map((attachment) => {
//                               const isImage = attachment.mimeType?.startsWith("image/")

//                               return (
//                                 <a
//                                   key={attachment.id}
//                                   href={attachment.url}
//                                   target="_blank"
//                                   rel="noreferrer"
//                                   className={`block overflow-hidden rounded-lg border ${
//                                     item.type === "sent"
//                                       ? "border-primary-foreground/20 bg-primary-foreground/10"
//                                       : "border-border bg-background"
//                                   }`}
//                                 >
//                                   {isImage ? (
//                                     <img
//                                       src={attachment.url}
//                                       alt={attachment.fileName}
//                                       className="max-h-56 w-full object-cover"
//                                     />
//                                   ) : (
//                                     <span className="flex items-center gap-2 px-3 py-2 text-xs">
//                                       <FileText className="h-4 w-4 shrink-0" />
//                                       <span className="truncate">
//                                         {attachment.fileName}
//                                       </span>
//                                     </span>
//                                   )}
//                                 </a>
//                               )
//                             })}
//                           </div>
//                         )}

//                         <div
//                           className={`mt-1 flex items-center justify-end gap-2 text-[11px] ${
//                             item.type === "sent"
//                               ? "text-primary-foreground/70"
//                               : "text-muted-foreground"
//                           }`}
//                         >
//                           <span>
//                             {formatDate(item.createdAt)} - {formatTime(item.createdAt)}
//                           </span>
//                           {item.type === "sent" && (
//                             <MessageStatus status={item.status} />
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="shrink-0 border-t bg-background px-1.5 py-1.5 sm:px-3 sm:py-2">
//             {error && (
//               <div className="px-2 pb-2 text-xs font-medium text-destructive">
//                 {error}
//               </div>
//             )}

//             {selectedFiles.length > 0 && (
//               <div className="flex gap-2 overflow-x-auto px-2 pb-2">
//                 {selectedFiles.map((file, index) => (
//                   <button
//                     key={`${file.name}-${file.lastModified}-${index}`}
//                     type="button"
//                     onClick={() => removeSelectedFile(index)}
//                     className="flex max-w-[180px] shrink-0 items-center gap-2 rounded-full border bg-muted/60 px-3 py-1.5 text-xs"
//                     title="Remove file"
//                   >
//                     <Paperclip className="h-3.5 w-3.5 shrink-0" />
//                     <span className="truncate">{file.name}</span>
//                     <X className="h-3.5 w-3.5 shrink-0" />
//                   </button>
//                 ))}
//               </div>
//             )}

//             <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
//               <div className="flex min-h-11 min-w-0 flex-1 items-center gap-1 rounded-full border bg-muted/35 px-1.5 py-1.5 focus-within:ring-2 focus-within:ring-primary/30 sm:px-2">
//                 <button
//                   type="button"
//                   className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-8"
//                   aria-label={t("attachFile")}
//                   onClick={() => attachmentInputRef.current?.click()}
//                 >
//                   <Paperclip className="h-4 w-4 sm:h-5 sm:w-5" />
//                 </button>
//                 <input
//                   ref={attachmentInputRef}
//                   type="file"
//                   className="hidden"
//                   accept="image/jpeg,image/png,image/webp,application/pdf"
//                   multiple
//                   onChange={handleSelectedFiles}
//                 />

//                 <textarea
//                   ref={messageInputRef}
//                   value={message}
//                   onChange={(e) => setMessage(e.target.value)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" && !e.shiftKey) {
//                       e.preventDefault()
//                       handleSend()
//                     }
//                   }}
//                   placeholder={t("writeMessage")}
//                   rows={1}
//                   className="no-scrollbar min-h-8 min-w-0 flex-1 resize-none bg-transparent px-1 py-1.5 text-sm leading-5 outline-none placeholder:text-muted-foreground [overflow-wrap:anywhere]"
//                 />

//                 <button
//                   type="button"
//                   className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-8"
//                   aria-label={t("openCamera")}
//                   onClick={() => cameraInputRef.current?.click()}
//                 >
//                   <Camera className="h-4 w-4 sm:h-5 sm:w-5" />
//                 </button>
//                 <input
//                   ref={cameraInputRef}
//                   type="file"
//                   accept="image/*"
//                   capture="environment"
//                   className="hidden"
//                   onChange={handleSelectedFiles}
//                 />
//               </div>

//               <button
//                 type="button"
//                 onClick={handleSend}
//                 className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:opacity-60 sm:size-11"
//                 disabled={!message.trim() || isSending}
//                 aria-label={t("sendMessage")}
//               >
//                 {isSending ? (
//                   <Loader2 className="h-4 w-4 animate-spin sm:h-5 sm:w-5" />
//                 ) : (
//                   <Send className="h-4 w-4 sm:h-5 sm:w-5" />
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       ) : (
//         !fullscreen && (
//           <button
//             type="button"
//             onClick={() => setOpen(true)}
//             className="fixed bottom-0 right-6 z-50 flex w-[280px] items-center justify-between rounded-t-xl border bg-background px-4 py-2 shadow-lg"
//           >
//             <div className="flex w-full items-center justify-between gap-2">
//               <div className="flex min-w-0 items-center gap-3">
//                 <img
//                   src={getAvatar(currentUser)}
//                   alt={t("avatar")}
//                   className="h-8 w-8 rounded-full object-cover"
//                 />
//                 <span className="truncate font-semibold">{t("newMessage")}</span>
//               </div>

//               <ChevronUp className="h-5 w-5 shrink-0" />
//             </div>
//           </button>
//         )
//       )}
//     </>
//   )
// }

// CHANGED BY RADHIKA 23-12-2026 11-15AM
//realtime sync for messages =============>

// "use client"

// import { Fragment, useCallback, useEffect, useRef, useState } from "react"
// import Link from "next/link"
// import { useTranslations } from "next-intl"
// import { useDispatch, useSelector } from "react-redux"
// import { toast } from "sonner"
// import {
//   ArrowRight,
//   ArrowLeft, Camera, CheckCheck, EllipsisVertical, ChevronUp, CircleX, Clock3, FileText, Loader2,
//   Maximize2, Mic, Paperclip, Search, Send, Square, X,
// } from "lucide-react"

// import { useCart } from "@/app/context/app-context"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { LoadingState } from "@/components/ui/loading-state"
// import {
//   Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
// } from "@/components/ui/dialog"
// import { ChatFileUpload, PostMessages, updateChatRead } from "../../redux/slices/postSlice"
// import { GetMessageReaders, GetMessageslist, GetMessageunreadCount } from "../../redux/slices/getSlice"

// const fallbackAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Crate"
// const API_ORIGIN = "https://crateapi.bexlgems.com"

// // How often to check for new messages (ms)
// const POLL_INTERVAL = 5000

// function formatTime(value) {
//   if (!value) return ""

//   return new Intl.DateTimeFormat(undefined, {
//     hour: "numeric",
//     minute: "2-digit",
//   }).format(new Date(value))
// }

// function formatDate(value) {
//   if (!value) return ""

//   const date = new Date(value)
//   const today = new Date()

//   if (date.toDateString() === today.toDateString()) return "Today"

//   return new Intl.DateTimeFormat(undefined, {
//     month: "short",
//     day: "numeric",
//   }).format(date)
// }

// function getAvatar(user) {
//   return user?.avatar || fallbackAvatar
// }

// function formatRole(roleKey) {
//   return String(roleKey ?? "")
//     .replaceAll("-", " ")
//     .replace(/\b\w/g, (letter) => letter.toUpperCase())
// }

// // The API can return a localhost or relative file URL; point it at the API server
// function toFileUrl(url) {
//   return String(url ?? "")
//     .replace(/^https?:\/\/localhost(:\d+)?/i, API_ORIGIN)
//     .replace(/^http:\/\/crateapi\.bexlgems\.com/i, API_ORIGIN)
//     .replace(/^\//, `${API_ORIGIN}/`)
// }

// // Decide how to show a file: image, audio, video or plain file
// function getFileKind(name = "", mimeType = "") {
//   const lower = name.toLowerCase()
//   if (lower.startsWith("voice-") || mimeType.startsWith("audio/") || /\.(mp3|wav|m4a|ogg|aac)$/.test(lower)) return "audio"
//   if (mimeType.startsWith("image/") || /\.(png|jpe?g|gif|webp|bmp)$/.test(lower)) return "image"
//   if (mimeType.startsWith("video/") || /\.(mp4|mov|webm)$/.test(lower)) return "video"
//   return "file"
// }

// // Map the API role code to a readable key (extend as needed)
// const roleKeyMap = {
//   O: "owner",
//   S: "store-manager",
//   T: "territory-manager",
//   E: "employee",
//   D: "department-manager",
//   A: "area-manager",
// }

// // Convert one API row into the shape the UI renders.
// function mapApiMessage(row, currentUserId) {
//   return {
//     id: row.messageId,
//     senderId: row.userId,
//     senderName: row.senderName,
//     senderRoleKey:
//       roleKeyMap[row.senderRoles] ?? String(row.senderRoles ?? "").toLowerCase(),
//     senderAccountStatus: "active",
//     senderAvatar: "",
//     type: Number(row.userId) === currentUserId ? "sent" : "received",
//     text: row.messageText ?? "",
//     status: "sent",
//     createdAt: row.createdDTS,
//     attachments: row.attachmentUrl
//       ? [{
//           id: row.messageId,
//           fileName: row.attachmentName || "Attachment",
//           url: toFileUrl(row.attachmentUrl),
//           kind: getFileKind(row.attachmentName || row.attachmentUrl),
//         }]
//       : [],
//   }
// }

// // True when the server list already has the bubble that is still "sending"
// function isSavedOnServer(pending, fetched) {
//   return fetched.some(
//     (row) =>
//       row.type === "sent" &&
//       Number(row.id) > pending.afterId &&
//       row.text === pending.text &&
//       (row.attachments[0]?.fileName ?? "") === (pending.attachments[0]?.fileName ?? ""),
//   )
// }

// const previewUser = {
//   id: 1,
//   name: "Crate Inc",
//   roleKey: "store-manager",
//   avatar: "",
// }

// function MessageStatus({ status }) {
//   if (status === "failed") {
//     return (
//       <span className="inline-flex items-center text-destructive" title="Failed">
//         <CircleX className="h-3.5 w-3.5" />
//       </span>
//     )
//   }

//   if (status === "sending") {
//     return (
//       <span className="inline-flex items-center" title="Sending">
//         <Clock3 className="h-3.5 w-3.5" />
//       </span>
//     )
//   }

//   return (
//     <span className="inline-flex items-center" title="Sent">
//       <CheckCheck className="h-3.5 w-3.5" />
//     </span>
//   )
// }

// function Attachment({ attachment, sent }) {
//   const { url, fileName, kind } = attachment

//   if (kind === "audio") {
//     return <audio controls preload="metadata" src={url} className="w-60 max-w-full" />
//   }
//   if (kind === "video") {
//     return <video controls preload="metadata" src={url} className="max-h-56 w-full rounded-lg" />
//   }

//   return (
//     <a
//       href={url}
//       target="_blank"
//       rel="noreferrer"
//       className={`block overflow-hidden rounded-lg border ${
//         sent ? "border-primary-foreground/20 bg-primary-foreground/10" : "border-border bg-background"
//       }`}
//     >
//       {kind === "image" ? (
//         <img src={url} alt={fileName} className="max-h-56 w-full object-cover" />
//       ) : (
//         <span className="flex items-center gap-2 px-3 py-2 text-xs">
//           <FileText className="h-4 w-4 shrink-0" />
//           <span className="truncate">{fileName}</span>
//         </span>
//       )}
//     </a>
//   )
// }

// function ReaderRow({ user }) {
//   const role = formatRole(roleKeyMap[user.roles] ?? user.roles)

//   return (
//     <li className="flex items-center gap-3 border-b px-4 py-3">
//       <span className="grid size-10 shrink-0 place-items-center rounded-full bg-muted text-sm font-semibold uppercase">
//         {user.name?.charAt(0) || "?"}
//       </span>
//       <div className="min-w-0">
//         <p className="truncate text-sm font-semibold">{user.name}</p>
//         <p className="text-xs text-muted-foreground">{role}</p>
//       </div>
//     </li>
//   )
// }

// // WhatsApp style "Message info" panel
// function MessageInfo({ message, onClose }) {
//   const { messageReadersData, messageReadersLoading, messageReadersError } = useSelector(
//     (state) => state.getSlice,
//   )
//   const [showRemaining, setShowRemaining] = useState(false)
//   const readBy = messageReadersData?.readBy ?? []
//   const notReadBy = messageReadersData?.notReadBy ?? []

//   return (
//     <aside
//       aria-label="Message info"
//       onKeyDown={(event) => event.key === "Escape" && onClose()}
//       className="absolute inset-y-0 right-0 z-20 flex w-full flex-col border-l bg-background shadow-xl sm:w-80"
//     >
//       <div className="flex items-center gap-3 border-b px-3 py-3">
//         <button type="button" autoFocus onClick={onClose} aria-label="Close message info" className="rounded-full p-1 hover:bg-muted">
//           <ArrowRight className="h-5 w-5" />
//         </button>
//         <h3 className="font-semibold">Message info</h3>
//       </div>

//       <div className="min-h-0 flex-1 overflow-y-auto">
//         <div className="space-y-2 border-b bg-muted/40 p-4">
//           {message.text && (
//             <p className="line-clamp-6 whitespace-pre-line break-words text-sm">{message.text}</p>
//           )}
//           {message.attachments?.map((attachment) => (
//             <Attachment key={attachment.id} attachment={attachment} sent={false} />
//           ))}
//           <p className="text-right text-[11px] text-muted-foreground">
//             {formatDate(message.createdAt)} - {formatTime(message.createdAt)}
//           </p>
//         </div>

//         {messageReadersLoading ? (
//           <LoadingState>Loading...</LoadingState>
//         ) : messageReadersError ? (
//           <p role="alert" className="p-4 text-sm text-destructive">Could not load message info.</p>
//         ) : messageReadersData ? (
//           <>
//             <div className="flex items-center justify-between border-b px-4 py-3">
//               <span className="text-sm font-semibold text-brand">Seen by ({readBy.length})</span>
//               <CheckCheck className="h-4 w-4 text-brand" />
//             </div>

//             {readBy.length > 0 ? (
//               <ul>{readBy.map((user) => <ReaderRow key={user.userId} user={user} />)}</ul>
//             ) : (
//               <p className="px-4 py-3 text-sm text-muted-foreground">No one has read this yet.</p>
//             )}

//             {notReadBy.length > 0 && (
//               <>
//                 <button
//                   type="button"
//                   aria-expanded={showRemaining}
//                   onClick={() => setShowRemaining((value) => !value)}
//                   className="w-full px-4 py-3 text-left text-sm text-muted-foreground hover:bg-muted"
//                 >
//                   {notReadBy.length} remaining
//                 </button>
//                 {showRemaining && (
//                   <ul>{notReadBy.map((user) => <ReaderRow key={user.userId} user={user} />)}</ul>
//                 )}
//               </>
//             )}
//           </>
//         ) : null}
//       </div>
//     </aside>
//   )
// }

// export default function Messages({ fullscreen = false }) {
//   const t = useTranslations("messages")
//   const dispatch = useDispatch()
//   const { fetchCustomerCart } = useCart()
//   const [open, setOpen] = useState(fullscreen)
//   const [message, setMessage] = useState("")
//   const [messages, setMessages] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [selectedFile, setSelectedFile] = useState(null) // single file only
//   const [isRecording, setIsRecording] = useState(false)
//   const [searchOpen, setSearchOpen] = useState(false)
//   const [searchQuery, setSearchQuery] = useState("")
//   const [clearDialogOpen, setClearDialogOpen] = useState(false)
//   const [error, setError] = useState("")
//   const [isSending, setIsSending] = useState(false)
//   const [infoMessage, setInfoMessage] = useState(null) // message shown in "Message info"
//   const messageAreaRef = useRef(null)
//   const messageInputRef = useRef(null)
//   const searchInputRef = useRef(null)
//   const attachmentInputRef = useRef(null)
//   const cameraInputRef = useRef(null)
//   const recorderRef = useRef(null)
//   const isFetchingRef = useRef(false) // prevents overlapping GET calls
//   const stickToBottomRef = useRef(true) // true while the user is near the bottom

//   // Text OR file is enough to enable the Send button
//   const canSend = Boolean(message.trim() || selectedFile) && !isSending && !isRecording

//   // ───────────── GET: reusable loader (mount, after POST, polling) ─────────────
//   const loadMessages = useCallback(
//     async (showLoader = false) => {
//       if (isFetchingRef.current) return
//       isFetchingRef.current = true

//       const custnmbr = localStorage.getItem("custnmbr")
//       const currentUserId = Number(localStorage.getItem("UserID"))

//       try {
//         const list = await dispatch(GetMessageslist(custnmbr)).unwrap()

//         const fetched = (Array.isArray(list) ? [...list] : [])
//           .sort((a, b) => new Date(a.createdDTS) - new Date(b.createdDTS))
//           .map((row) => mapApiMessage(row, currentUserId))

//         setMessages((current) => {
//           // keep local bubbles that are still sending or failed
//           const pending = current.filter(
//             (m) =>
//               m.status === "failed" ||
//               (m.status === "sending" && !isSavedOnServer(m, fetched)),
//           )
//           const merged = [...fetched, ...pending]

//           // skip the re-render if nothing changed
//           const same =
//             current.length === merged.length &&
//             current.every(
//               (m, i) =>
//                 m.id === merged[i].id &&
//                 m.text === merged[i].text &&
//                 m.status === merged[i].status,
//             )

//           return same ? current : merged
//         })
//       } catch (err) {
//         // Only show load errors for the first load, not for every poll
//         if (showLoader) {
//           setError(typeof err === "string" ? err : err?.message || "Failed to load messages.")
//         }
//       } finally {
//         isFetchingRef.current = false
//         if (showLoader) setLoading(false)
//       }
//     },
//     [dispatch],
//   )

//   // Initial load
//   useEffect(() => {
//     loadMessages(true)
//   }, [loadMessages])

//   // Polling for "real-time" updates (only while the tab is visible)
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (!document.hidden) loadMessages()
//     }, POLL_INTERVAL)

//     // Refresh immediately when the user comes back to the tab
//     function handleVisibility() {
//       if (!document.hidden) loadMessages()
//     }
//     document.addEventListener("visibilitychange", handleVisibility)

//     return () => {
//       clearInterval(interval)
//       document.removeEventListener("visibilitychange", handleVisibility)
//     }
//   }, [loadMessages])

//   useEffect(() => {
//     function handleSearch() {
//       setSearchOpen(true)
//       requestAnimationFrame(() => searchInputRef.current?.focus())
//     }

//     function handleClear() {
//       setClearDialogOpen(true)
//     }

//     window.addEventListener("aloha-messages-search", handleSearch)
//     window.addEventListener("aloha-messages-clear", handleClear)

//     return () => {
//       window.removeEventListener("aloha-messages-search", handleSearch)
//       window.removeEventListener("aloha-messages-clear", handleClear)
//     }
//   }, [])

//   // Turn the mic off if the user leaves the page while recording
//   useEffect(() => () => {
//     const recorder = recorderRef.current
//     if (!recorder) return
//     recorder.onstop = null
//     recorder.stream.getTracks().forEach((track) => track.stop())
//   }, [])

//   // ───────────── Mark chat as read (then refresh the unread badge) ─────────────
//   const lastReadSentRef = useRef("")

//   const markRead = useCallback(async () => {
//     if (!open || document.hidden || !stickToBottomRef.current) return

//     const custnmbr = localStorage.getItem("custnmbr")
//     const userId = Number(localStorage.getItem("UserID"))
//     const upToMessageId = Math.max(
//       0,
//       ...messages
//         .filter((m) => m.status !== "sending" && m.status !== "failed")
//         .map((m) => Number(m.id) || 0),
//     )
//     const key = `${custnmbr}:${userId}:${upToMessageId}`
//     if (!custnmbr || !userId || !upToMessageId || lastReadSentRef.current === key) return

//     lastReadSentRef.current = key
//     try {
//       await dispatch(updateChatRead({ custnmbr, userId, upToMessageId })).unwrap()
//       dispatch(GetMessageunreadCount(custnmbr))
//     } catch {
//       lastReadSentRef.current = "" // retry next time
//     }
//   }, [open, messages, dispatch])

//   useEffect(() => {
//     markRead()
//     document.addEventListener("visibilitychange", markRead)
//     return () => document.removeEventListener("visibilitychange", markRead)
//   }, [markRead])

//   function openMessageInfo(item) {
//     setInfoMessage(item)
//     dispatch(GetMessageReaders(item.id))
//   }

//   // Track whether the user is near the bottom of the list
//   function handleMessageAreaScroll() {
//     const el = messageAreaRef.current
//     if (!el) return

//     stickToBottomRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80
//     markRead()
//   }

//   // Auto-scroll only when the user is already at the bottom
//   useEffect(() => {
//     if (!messageAreaRef.current) return
//     if (!stickToBottomRef.current) return

//     messageAreaRef.current.scrollTop = messageAreaRef.current.scrollHeight
//   }, [messages, open, loading])

//   useEffect(() => {
//     if (!messageInputRef.current) return

//     const input = messageInputRef.current
//     input.style.height = "auto"
//     input.style.height = `${Math.min(input.scrollHeight, 72)}px`
//     input.style.overflowY = input.scrollHeight > 72 ? "auto" : "hidden"
//   }, [message])

//   function confirmClearChat() {
//     // NOTE: this only clears local state. Add a delete API call here if the
//     // chat should really be removed from the database, otherwise the next
//     // poll will bring the messages back.
//     setMessages([])
//     setInfoMessage(null)
//     setSearchQuery("")
//     setSearchOpen(false)
//     setClearDialogOpen(false)
//   }

//   // ───────────── POST: text only, or file (with optional text) ─────────────
//   async function handleSend() {
//     if (!canSend) return

//     const text = message.trim()
//     const file = selectedFile

//     // Read localStorage inside the handler so it never runs during SSR
//     const custnmbr = localStorage.getItem("custnmbr")
//     const userId = Number(localStorage.getItem("UserID")) // API expects a number
//     const senderName = localStorage.getItem("name") || previewUser.name

//     const tempId = `temp-${Date.now()}`
//     const previewUrl = file ? URL.createObjectURL(file) : ""

//     // Always jump to the bottom after the user sends a message
//     stickToBottomRef.current = true

//     // Optimistic bubble with the "sending" clock icon
//     setMessages((currentMessages) => [
//       ...currentMessages,
//       {
//         id: tempId,
//         afterId: Math.max(0, ...currentMessages.map((m) => Number(m.id) || 0)),
//         senderId: userId,
//         senderName,
//         senderRoleKey: previewUser.roleKey,
//         senderAccountStatus: "active",
//         senderAvatar: previewUser.avatar,
//         type: "sent",
//         text,
//         status: "sending",
//         createdAt: new Date().toISOString(),
//         attachments: file
//           ? [{ id: tempId, fileName: file.name, url: previewUrl, kind: getFileKind(file.name, file.type) }]
//           : [],
//       },
//     ])
//     setMessage("")
//     setSelectedFile(null)
//     setError("")
//     setIsSending(true)

//     const setStatus = (status) =>
//       setMessages((currentMessages) =>
//         currentMessages.map((item) => (item.id === tempId ? { ...item, status } : item)),
//       )

//     try {
//       if (file) {
//         const data = await dispatch(
//           ChatFileUpload({ custnmbr, userId, file, messageText: text }),
//         ).unwrap()
//         toast.success("File uploaded successfully.")
//         // The server added items to the cart, so refresh the cart count
//         if (data?.cart?.addedCount > 0) fetchCustomerCart()
//       } else {
//         await dispatch(PostMessages({ data: { custnmbr, userId, messageText: text } })).unwrap()
//       }
//       setStatus("sent")
//     } catch (err) {
//       // Red failed icon on the bubble, and keep the input so the user can retry
//       setStatus("failed")
//       if (file) toast.error("Failed to upload file.")
//       setError(typeof err === "string" ? err : err?.message || "Failed to send message.")
//       setMessage(text)
//       setSelectedFile(file)
//       setIsSending(false)
//       return
//     }

//     setIsSending(false)

//     // POST done -> GET again; the saved message (and the reply) replace the temp bubble
//     await loadMessages()
//     if (previewUrl) setTimeout(() => URL.revokeObjectURL(previewUrl), 5000)
//   }

//   function handleSelectedFile(event) {
//     const file = event.target.files?.[0]
//     if (file) setSelectedFile(file) // a new pick replaces the old one
//     event.target.value = "" // allows picking the same file again
//   }

//   // ───────────── Voice recording ─────────────
//   async function toggleRecording() {
//     if (isRecording) {
//       recorderRef.current?.stop()
//       return
//     }

//     setError("")
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
//       const recorder = new MediaRecorder(stream)
//       const chunks = []

//       recorder.ondataavailable = (event) => chunks.push(event.data)
//       recorder.onstop = () => {
//         const type = recorder.mimeType.split(";")[0] || "audio/webm"
//         const extension = type.includes("mp4") ? "m4a" : type.includes("ogg") ? "ogg" : "webm"
//         setSelectedFile(new File(chunks, `voice-${Date.now()}.${extension}`, { type }))
//         stream.getTracks().forEach((track) => track.stop())
//         recorderRef.current = null
//         setIsRecording(false)
//       }

//       recorderRef.current = recorder
//       recorder.start()
//       setIsRecording(true)
//     } catch {
//       setError("Cannot record. Please allow microphone access.")
//     }
//   }

//   const chatBoxClass = fullscreen
//     ? "relative flex h-full min-h-0 flex-col overflow-hidden bg-background"
//     : "fixed bottom-0 right-6 z-50 flex h-[620px] w-[430px] flex-col overflow-hidden rounded-t-xl border bg-background shadow-2xl"
//   const normalizedSearchQuery = searchQuery.trim().toLowerCase()
//   const visibleMessages = normalizedSearchQuery
//     ? messages.filter((item) => {
//         const text = item.text ?? ""
//         const attachmentText = (item.attachments ?? [])
//           .map((attachment) => attachment.fileName)
//           .join(" ")

//         return `${text} ${attachmentText}`.toLowerCase().includes(normalizedSearchQuery)
//       })
//     : messages
//   const currentUser = previewUser
//   const loadingOlder = false
//   const clearError = ""
//   const isClearing = false
//   const iconButtonClass =
//     "grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-8"

//   return (
//     <>
//       <Dialog
//         open={clearDialogOpen}
//         onOpenChange={(nextOpen) => {
//           if (!isClearing) setClearDialogOpen(nextOpen)
//         }}
//       >
//         <DialogContent showCloseButton={!isClearing}>
//           <DialogHeader>
//             <DialogTitle>Clear all chats?</DialogTitle>
//             <DialogDescription>
//               This permanently deletes every message for all users from the
//               database. This action cannot be undone.
//             </DialogDescription>
//           </DialogHeader>

//           {clearError ? (
//             <div role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive">
//               {clearError}
//             </div>
//           ) : null}

//           <DialogFooter>
//             <Button type="button" variant="outline" disabled={isClearing} onClick={() => setClearDialogOpen(false)}>
//               Cancel
//             </Button>
//             <Button type="button" variant="destructive" disabled={isClearing} onClick={confirmClearChat}>
//               {isClearing ? <Loader2 className="animate-spin" /> : null}
//               {isClearing ? "Clearing..." : "Confirm"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {open ? (
//         <div className={chatBoxClass}>
//           {!fullscreen && (
//             <div className="flex items-center justify-between border-b bg-muted/40 px-4 py-3">
//               <div className="flex min-w-0 items-center gap-3">
//                 <img src={getAvatar(currentUser)} alt={t("customer")} className="h-9 w-9 rounded-full object-cover" />
//                 <div className="min-w-0">
//                   <h3 className="truncate font-semibold">{t("newMessage")}</h3>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2">
//                 <Link href="/messages">
//                   <button type="button" className="rounded-md p-1 hover:bg-muted" aria-label={t("openMessagesPage")}>
//                     <Maximize2 className="h-4 w-4" />
//                   </button>
//                 </Link>

//                 <button type="button" onClick={() => setOpen(false)} className="rounded-md p-1 hover:bg-muted" aria-label={t("closeChat")}>
//                   <X className="h-5 w-5" />
//                 </button>
//               </div>
//             </div>
//           )}

//           <div
//             ref={messageAreaRef}
//             onScroll={handleMessageAreaScroll}
//             className={`min-h-0 flex-1 overflow-y-auto px-2 py-3 sm:px-5 sm:py-4 ${loading ? "flex flex-col" : ""}`}
//           >
//             {searchOpen && (
//               <div className="sticky top-0 z-10 -mx-2 mb-3 border-b bg-background/95 px-2 pb-3 backdrop-blur sm:-mx-5 sm:px-5">
//                 <div className="flex min-h-10 items-center gap-2 rounded-full border bg-muted/35 px-3">
//                   <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
//                   <input
//                     ref={searchInputRef}
//                     value={searchQuery}
//                     onChange={(event) => setSearchQuery(event.target.value)}
//                     placeholder="Search messages"
//                     className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
//                   />
//                   <button
//                     type="button"
//                     className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
//                     aria-label="Close search"
//                     onClick={() => {
//                       setSearchOpen(false)
//                       setSearchQuery("")
//                     }}
//                   >
//                     <X className="h-4 w-4" />
//                   </button>
//                 </div>
//               </div>
//             )}
//             {loading ? (
//               <LoadingState className="flex-1">Loading messages...</LoadingState>
//             ) : visibleMessages.length === 0 ? (
//               <div className="flex h-full items-center justify-center px-8 text-center text-sm text-muted-foreground">
//                 {normalizedSearchQuery
//                   ? "No messages found."
//                   : "Start a team conversation between store managers and employees."}
//               </div>
//             ) : (
//               <div className="flex min-h-full flex-col">
//                 {loadingOlder && (
//                   <div className="flex justify-center pb-3 text-muted-foreground">
//                     <Loader2 className="h-4 w-4 animate-spin" />
//                   </div>
//                 )}

//                 <div className="mt-auto space-y-4 sm:space-y-5">
//                   {visibleMessages.map((item, index) => {
//                     const previous = visibleMessages[index - 1]
//                     const isNewDay =
//                       !previous ||
//                       new Date(previous.createdAt).toDateString() !== new Date(item.createdAt).toDateString()

//                     return (
//                       <Fragment key={item.id}>
//                         {isNewDay && (
//                           <div className="flex items-center gap-2 sm:gap-3">
//                             <div className="h-px flex-1 bg-border" />
//                             <span className="text-xs font-semibold text-muted-foreground">
//                               {formatDate(item.createdAt)}
//                             </span>
//                             <div className="h-px flex-1 bg-border" />
//                           </div>
//                         )}

//                         <div
//                           className={`flex min-w-0 gap-2 sm:gap-3 ${item.type === "sent" ? "justify-end" : "items-start"}`}
//                         >
//                           {item.type === "received" && (
//                             <img
//                               src={item.senderAvatar || fallbackAvatar}
//                               alt={item.senderName || t("customer")}
//                               className="h-8 w-8 shrink-0 rounded-full object-cover sm:h-10 sm:w-10"
//                             />
//                           )}

//                           {item.type === "sent" && item.status === "sent" && (
//                             <button
//                               type="button"
//                               onClick={() => openMessageInfo(item)}
//                               aria-label="Message info"
//                               title="Message info"
//                               className="grid size-7 shrink-0 place-items-center self-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
//                             >
//                               <EllipsisVertical className="h-4 w-4" />
//                             </button>
//                           )}

//                           <div
//                             className={`min-w-0 max-w-[82%] sm:max-w-[520px] ${
//                               item.type === "sent"
//                                 ? "rounded-2xl bg-primary px-3 py-2 text-primary-foreground sm:px-4"
//                                 : "rounded-2xl bg-muted px-3 py-2 sm:px-4"
//                             }`}
//                           >
//                             {item.type !== "sent" && (
//                               <div className="mb-1 flex min-w-0 items-baseline gap-2 leading-5 justify-between">
//                                 <span className="truncate text-sm font-semibold text-foreground">
//                                   {item.senderName || t("customer")}
//                                 </span>
//                                 {item.senderAccountStatus === "removed" ? (
//                                   <Badge variant="destructive" className="shrink-0 text-[10px]">
//                                     Removed
//                                   </Badge>
//                                 ) : item.senderAccountStatus === "inactive" ? (
//                                   <Badge variant="outline" className="shrink-0 text-[10px] text-muted-foreground">
//                                     Inactive
//                                   </Badge>
//                                 ) : item.senderRoleKey ? (
//                                   <span className="shrink-0 text-[11px] font-normal text-muted-foreground">
//                                     ~ {formatRole(item.senderRoleKey)}
//                                   </span>
//                                 ) : null}
//                               </div>
//                             )}

//                             {item.text && (
//                               <p className="whitespace-pre-line break-words text-sm leading-relaxed">{item.text}</p>
//                             )}

//                             {item.attachments?.length > 0 && (
//                               <div className="mt-2 space-y-2">
//                                 {item.attachments.map((attachment) => (
//                                   <Attachment key={attachment.id} attachment={attachment} sent={item.type === "sent"} />
//                                 ))}
//                               </div>
//                             )}

//                             <div
//                               className={`mt-1 flex items-center justify-end gap-2 text-[11px] ${
//                                 item.type === "sent" ? "text-primary-foreground/70" : "text-muted-foreground"
//                               }`}
//                             >
//                               <span>
//                                 {formatDate(item.createdAt)} - {formatTime(item.createdAt)}
//                               </span>
//                               {item.type === "sent" && <MessageStatus status={item.status} />}
//                             </div>
//                           </div>

//                           {/* {item.type === "received" && item.status === "sent" && (
//                             <button
//                               type="button"
//                               onClick={() => openMessageInfo(item)}
//                               aria-label="Message info"
//                               title="Message info"
//                               className="grid size-7 shrink-0 place-items-center self-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
//                             >
//                               <EllipsisVertical className="h-4 w-4" />
//                             </button>
//                           )} */}

//                         </div>
//                       </Fragment>
//                     )
//                   })}
//                 </div>
//               </div>
//             )}
//           </div>

//           {infoMessage && (
//             <MessageInfo
//               key={infoMessage.id}
//               message={infoMessage}
//               onClose={() => setInfoMessage(null)}
//             />
//           )}

//           <div className="shrink-0 border-t bg-background px-1.5 py-1.5 sm:px-3 sm:py-2">
//             {error && <div className="px-2 pb-2 text-xs font-medium text-destructive">{error}</div>}

//             {isRecording && (
//               <p role="status" className="px-2 pb-2 text-xs font-medium text-destructive">
//                 Recording… tap the stop button to finish.
//               </p>
//             )}

//             {selectedFile && (
//               <div className="flex px-2 pb-2">
//                 <button
//                   type="button"
//                   onClick={() => setSelectedFile(null)}
//                   className="flex max-w-[240px] items-center gap-2 rounded-full border bg-muted/60 px-3 py-1.5 text-xs"
//                   title="Remove file"
//                 >
//                   <Paperclip className="h-3.5 w-3.5 shrink-0" />
//                   <span className="truncate">{selectedFile.name}</span>
//                   <X className="h-3.5 w-3.5 shrink-0" />
//                 </button>
//               </div>
//             )}

//             <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
//               <div className="flex min-h-11 min-w-0 flex-1 items-center gap-1 rounded-full border bg-muted/35 px-1.5 py-1.5 focus-within:ring-2 focus-within:ring-primary/30 sm:px-2">
//                 <button
//                   type="button"
//                   className={iconButtonClass}
//                   aria-label={t("attachFile")}
//                   onClick={() => attachmentInputRef.current?.click()}
//                 >
//                   <Paperclip className="h-4 w-4 sm:h-5 sm:w-5" />
//                 </button>
//                 {/* No "accept" and no "multiple": any file type, one at a time */}
//                 <input ref={attachmentInputRef} type="file" className="hidden" onChange={handleSelectedFile} />

//                 <textarea
//                   ref={messageInputRef}
//                   value={message}
//                   onChange={(e) => setMessage(e.target.value)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" && !e.shiftKey) {
//                       e.preventDefault()
//                       handleSend()
//                     }
//                   }}
//                   placeholder={t("writeMessage")}
//                   rows={1}
//                   className="no-scrollbar min-h-8 min-w-0 flex-1 resize-none bg-transparent px-1 py-1.5 text-sm leading-5 outline-none placeholder:text-muted-foreground [overflow-wrap:anywhere]"
//                 />

//                 <button
//                   type="button"
//                   className={`${iconButtonClass} ${isRecording ? "text-destructive" : ""}`}
//                   aria-label={isRecording ? "Stop recording" : "Record voice message"}
//                   onClick={toggleRecording}
//                 >
//                   {isRecording ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4 sm:h-5 sm:w-5" />}
//                 </button>

//                 <button
//                   type="button"
//                   className={iconButtonClass}
//                   aria-label={t("openCamera")}
//                   onClick={() => cameraInputRef.current?.click()}
//                 >
//                   <Camera className="h-4 w-4 sm:h-5 sm:w-5" />
//                 </button>
//                 <input
//                   ref={cameraInputRef}
//                   type="file"
//                   accept="image/*"
//                   capture="environment"
//                   className="hidden"
//                   onChange={handleSelectedFile}
//                 />
//               </div>

//               <button
//                 type="button"
//                 onClick={handleSend}
//                 className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:opacity-60 sm:size-11"
//                 disabled={!canSend}
//                 aria-label={t("sendMessage")}
//               >
//                 {isSending ? (
//                   <Loader2 className="h-4 w-4 animate-spin sm:h-5 sm:w-5" />
//                 ) : (
//                   <Send className="h-4 w-4 sm:h-5 sm:w-5" />
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       ) : (
//         !fullscreen && (
//           <button
//             type="button"
//             onClick={() => setOpen(true)}
//             className="fixed bottom-0 right-6 z-50 flex w-[280px] items-center justify-between rounded-t-xl border bg-background px-4 py-2 shadow-lg"
//           >
//             <div className="flex w-full items-center justify-between gap-2">
//               <div className="flex min-w-0 items-center gap-3">
//                 <img src={getAvatar(currentUser)} alt={t("avatar")} className="h-8 w-8 rounded-full object-cover" />
//                 <span className="truncate font-semibold">{t("newMessage")}</span>
//               </div>

//               <ChevronUp className="h-5 w-5 shrink-0" />
//             </div>
//           </button>
//         )
//       )}
//     </>
//   )
// }

// "use client"

// import { Fragment, useCallback, useEffect, useRef, useState } from "react"
// import Link from "next/link"
// import { useTranslations } from "next-intl"
// import { useDispatch, useSelector } from "react-redux"
// import { toast } from "sonner"
// import {
//   ArrowRight,
//   ArrowLeft, Camera, CheckCheck, EllipsisVertical, ChevronUp, CircleX, Clock3, FileText, Loader2,
//   Maximize2, Mic, Paperclip, Search, Send, Square, X,
// } from "lucide-react"

// import { useCart } from "@/app/context/app-context"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { LoadingState } from "@/components/ui/loading-state"
// import {
//   Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
// } from "@/components/ui/dialog"
// import { ChatFileUpload, PostMessages, updateChatRead } from "../../redux/slices/postSlice"
// import { GetMessageReaders, GetMessageslist, GetMessageunreadCount } from "../../redux/slices/getSlice"

// const fallbackAvatar = "https://api.dicebear.com/9.x/adventurer/svg?seed=Crate"
// const API_ORIGIN = "https://crateapi.bexlgems.com"

// // How often to check for new messages (ms)
// const POLL_INTERVAL = 5000

// function formatTime(value) {
//   if (!value) return ""

//   return new Intl.DateTimeFormat(undefined, {
//     hour: "numeric",
//     minute: "2-digit",
//   }).format(new Date(value))
// }

// function formatDate(value) {
//   if (!value) return ""

//   const date = new Date(value)
//   const today = new Date()

//   if (date.toDateString() === today.toDateString()) return "Today"

//   return new Intl.DateTimeFormat(undefined, {
//     month: "short",
//     day: "numeric",
//   }).format(date)
// }

// function getAvatar(user) {
//   return user?.avatar || fallbackAvatar
// }

// function formatRole(roleKey) {
//   return String(roleKey ?? "")
//     .replaceAll("-", " ")
//     .replace(/\b\w/g, (letter) => letter.toUpperCase())
// }

// // The API can return a localhost or relative file URL; point it at the API server
// function toFileUrl(url) {
//   return String(url ?? "")
//     .replace(/^https?:\/\/localhost(:\d+)?/i, API_ORIGIN)
//     .replace(/^http:\/\/crateapi\.bexlgems\.com/i, API_ORIGIN)
//     .replace(/^\//, `${API_ORIGIN}/`)
// }

// // Decide how to show a file: image, audio, video or plain file
// function getFileKind(name = "", mimeType = "") {
//   const lower = name.toLowerCase()
//   if (lower.startsWith("voice-") || mimeType.startsWith("audio/") || /\.(mp3|wav|m4a|ogg|aac)$/.test(lower)) return "audio"
//   if (mimeType.startsWith("image/") || /\.(png|jpe?g|gif|webp|bmp)$/.test(lower)) return "image"
//   if (mimeType.startsWith("video/") || /\.(mp4|mov|webm)$/.test(lower)) return "video"
//   return "file"
// }

// // Map the API role code to a readable key (extend as needed)
// const roleKeyMap = {
//   O: "owner",
//   S: "store-manager",
//   T: "territory-manager",
//   E: "employee",
//   D: "department-manager",
//   A: "area-manager",
// }

// // Convert one API row into the shape the UI renders.
// function mapApiMessage(row, currentUserId) {
//   return {
//     id: row.messageId,
//     senderId: row.userId,
//     senderName: row.senderName,
//     senderRoleKey:
//       roleKeyMap[row.senderRoles] ?? String(row.senderRoles ?? "").toLowerCase(),
//     senderAccountStatus: "active",
//     senderAvatar: "",
//     type: Number(row.userId) === currentUserId ? "sent" : "received",
//     text: row.messageText ?? "",
//     status: "sent",
//     createdAt: row.createdDTS,
//     attachments: row.attachmentUrl
//       ? [{
//           id: row.messageId,
//           fileName: row.attachmentName || "Attachment",
//           url: toFileUrl(row.attachmentUrl),
//           kind: getFileKind(row.attachmentName || row.attachmentUrl),
//         }]
//       : [],
//   }
// }

// // True when the server list already has the bubble that is still "sending"
// function isSavedOnServer(pending, fetched) {
//   return fetched.some(
//     (row) =>
//       row.type === "sent" &&
//       Number(row.id) > pending.afterId &&
//       row.text === pending.text &&
//       (row.attachments[0]?.fileName ?? "") === (pending.attachments[0]?.fileName ?? ""),
//   )
// }

// const previewUser = {
//   id: 1,
//   name: "Crate Inc",
//   roleKey: "store-manager",
//   avatar: "",
// }

// function MessageStatus({ status }) {
//   if (status === "failed") {
//     return (
//       <span className="inline-flex items-center text-destructive" title="Failed">
//         <CircleX className="h-3.5 w-3.5" />
//       </span>
//     )
//   }

//   if (status === "sending") {
//     return (
//       <span className="inline-flex items-center" title="Sending">
//         <Clock3 className="h-3.5 w-3.5" />
//       </span>
//     )
//   }

//   return (
//     <span className="inline-flex items-center" title="Sent">
//       <CheckCheck className="h-3.5 w-3.5" />
//     </span>
//   )
// }

// function Attachment({ attachment, sent }) {
//   const { url, fileName, kind } = attachment

//   if (kind === "audio") {
//     return <audio controls preload="metadata" src={url} className="w-60 max-w-full" />
//   }
//   if (kind === "video") {
//     return <video controls preload="metadata" src={url} className="max-h-56 w-full rounded-lg" />
//   }

//   return (
//     <a
//       href={url}
//       target="_blank"
//       rel="noreferrer"
//       className={`block overflow-hidden rounded-lg border ${
//         sent ? "border-primary-foreground/20 bg-primary-foreground/10" : "border-border bg-background"
//       }`}
//     >
//       {kind === "image" ? (
//         <img src={url} alt={fileName} className="max-h-56 w-full object-cover" />
//       ) : (
//         <span className="flex items-center gap-2 px-3 py-2 text-xs">
//           <FileText className="h-4 w-4 shrink-0" />
//           <span className="truncate">{fileName}</span>
//         </span>
//       )}
//     </a>
//   )
// }

// function ReaderRow({ user }) {
//   const role = formatRole(roleKeyMap[user.roles] ?? user.roles)

//   return (
//     <li className="flex items-center gap-3 border-b px-4 py-3">
//       <span className="grid size-10 shrink-0 place-items-center rounded-full bg-muted text-sm font-semibold uppercase">
//         {user.name?.charAt(0) || "?"}
//       </span>
//       <div className="min-w-0">
//         <p className="truncate text-sm font-semibold">{user.name}</p>
//         <p className="text-xs text-muted-foreground">{role}</p>
//       </div>
//     </li>
//   )
// }

// // WhatsApp style "Message info" panel
// function MessageInfo({ message, onClose }) {
//   const { messageReadersData, messageReadersLoading, messageReadersError } = useSelector(
//     (state) => state.getSlice,
//   )
//   const [showRemaining, setShowRemaining] = useState(false)
//   const readBy = messageReadersData?.readBy ?? []
//   const notReadBy = messageReadersData?.notReadBy ?? []

//   return (
//     <aside
//       aria-label="Message info"
//       onKeyDown={(event) => event.key === "Escape" && onClose()}
//       className="absolute inset-y-0 right-0 z-20 flex w-full flex-col border-l bg-background shadow-xl sm:w-80"
//     >
//       <div className="flex items-center gap-3 border-b px-3 py-3">
//         <button type="button" autoFocus onClick={onClose} aria-label="Close message info" className="rounded-full p-1 hover:bg-muted">
//           <ArrowRight className="h-5 w-5" />
//         </button>
//         <h3 className="font-semibold">Message info</h3>
//       </div>

//       <div className="min-h-0 flex-1 overflow-y-auto">
//         <div className="space-y-2 border-b bg-muted/40 p-4">
//           {message.text && (
//             <p className="line-clamp-6 whitespace-pre-line break-words text-sm">{message.text}</p>
//           )}
//           {message.attachments?.map((attachment) => (
//             <Attachment key={attachment.id} attachment={attachment} sent={false} />
//           ))}
//           <p className="text-right text-[11px] text-muted-foreground">
//             {formatDate(message.createdAt)} - {formatTime(message.createdAt)}
//           </p>
//         </div>

//         {messageReadersLoading ? (
//           <LoadingState>Loading...</LoadingState>
//         ) : messageReadersError ? (
//           <p role="alert" className="p-4 text-sm text-destructive">Could not load message info.</p>
//         ) : messageReadersData ? (
//           <>
//             <div className="flex items-center justify-between border-b px-4 py-3">
//               <span className="text-sm font-semibold text-brand">Seen by ({readBy.length})</span>
//               <CheckCheck className="h-4 w-4 text-brand" />
//             </div>

//             {readBy.length > 0 ? (
//               <ul>{readBy.map((user) => <ReaderRow key={user.userId} user={user} />)}</ul>
//             ) : (
//               <p className="px-4 py-3 text-sm text-muted-foreground">No one has read this yet.</p>
//             )}

//             {notReadBy.length > 0 && (
//               <>
//                 <button
//                   type="button"
//                   aria-expanded={showRemaining}
//                   onClick={() => setShowRemaining((value) => !value)}
//                   className="w-full px-4 py-3 text-left text-sm text-muted-foreground hover:bg-muted"
//                 >
//                   {notReadBy.length} remaining
//                 </button>
//                 {showRemaining && (
//                   <ul>{notReadBy.map((user) => <ReaderRow key={user.userId} user={user} />)}</ul>
//                 )}
//               </>
//             )}
//           </>
//         ) : null}
//       </div>
//     </aside>
//   )
// }

// export default function Messages({ fullscreen = false }) {
//   const t = useTranslations("messages")
//   const dispatch = useDispatch()
//   const { fetchCustomerCart } = useCart()
//   const [open, setOpen] = useState(fullscreen)
//   const [message, setMessage] = useState("")
//   const [messages, setMessages] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [selectedFile, setSelectedFile] = useState(null) // single file only
//   const [isRecording, setIsRecording] = useState(false)
//   const [searchOpen, setSearchOpen] = useState(false)
//   const [searchQuery, setSearchQuery] = useState("")
//   const [clearDialogOpen, setClearDialogOpen] = useState(false)
//   const [error, setError] = useState("")
//   const [isSending, setIsSending] = useState(false)
//   const [infoMessage, setInfoMessage] = useState(null) // message shown in "Message info"
//   const messageAreaRef = useRef(null)
//   const messageInputRef = useRef(null)
//   const searchInputRef = useRef(null)
//   const attachmentInputRef = useRef(null)
//   const cameraInputRef = useRef(null)
//   const recorderRef = useRef(null)
//   const isFetchingRef = useRef(false) // prevents overlapping GET calls
//   const stickToBottomRef = useRef(true) // true while the user is near the bottom
//   const lastSeenIdRef = useRef(0) // newest server message id already shown

//   // Text OR file is enough to enable the Send button
//   const canSend = Boolean(message.trim() || selectedFile) && !isSending && !isRecording

//   // ───────────── GET: reusable loader (mount, after POST, polling) ─────────────
//   const loadMessages = useCallback(
//     async (showLoader = false) => {
//       if (isFetchingRef.current) return
//       isFetchingRef.current = true

//       const custnmbr = localStorage.getItem("custnmbr")
//       const currentUserId = Number(localStorage.getItem("UserID"))

//       try {
//         const list = await dispatch(GetMessageslist(custnmbr)).unwrap()

//         const fetched = (Array.isArray(list) ? [...list] : [])
//           .sort((a, b) => new Date(a.createdDTS) - new Date(b.createdDTS))
//           .map((row) => mapApiMessage(row, currentUserId))

//         setMessages((current) => {
//           // keep local bubbles that are still sending or failed
//           const pending = current.filter(
//             (m) =>
//               m.status === "failed" ||
//               (m.status === "sending" && !isSavedOnServer(m, fetched)),
//           )
//           const merged = [...fetched, ...pending]

//           // skip the re-render if nothing changed
//           const same =
//             current.length === merged.length &&
//             current.every(
//               (m, i) =>
//                 m.id === merged[i].id &&
//                 m.text === merged[i].text &&
//                 m.status === merged[i].status,
//             )

//           return same ? current : merged
//         })
//       } catch (err) {
//         // Only show load errors for the first load, not for every poll
//         if (showLoader) {
//           setError(typeof err === "string" ? err : err?.message || "Failed to load messages.")
//         }
//       } finally {
//         isFetchingRef.current = false
//         if (showLoader) setLoading(false)
//       }
//     },
//     [dispatch],
//   )

//   // Initial load
//   useEffect(() => {
//     loadMessages(true)
//   }, [loadMessages])

//   // Polling for "real-time" updates (only while the tab is visible)
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (!document.hidden) loadMessages()
//     }, POLL_INTERVAL)

//     // Refresh immediately when the user comes back to the tab
//     function handleVisibility() {
//       if (!document.hidden) loadMessages()
//     }
//     document.addEventListener("visibilitychange", handleVisibility)

//     return () => {
//       clearInterval(interval)
//       document.removeEventListener("visibilitychange", handleVisibility)
//     }
//   }, [loadMessages])

//   useEffect(() => {
//     function handleSearch() {
//       setSearchOpen(true)
//       requestAnimationFrame(() => searchInputRef.current?.focus())
//     }

//     function handleClear() {
//       setClearDialogOpen(true)
//     }

//     window.addEventListener("aloha-messages-search", handleSearch)
//     window.addEventListener("aloha-messages-clear", handleClear)

//     return () => {
//       window.removeEventListener("aloha-messages-search", handleSearch)
//       window.removeEventListener("aloha-messages-clear", handleClear)
//     }
//   }, [])

//   // Turn the mic off if the user leaves the page while recording
//   useEffect(() => () => {
//     const recorder = recorderRef.current
//     if (!recorder) return
//     recorder.onstop = null
//     recorder.stream.getTracks().forEach((track) => track.stop())
//   }, [])

//   // ───────────── Mark chat as read (then refresh the unread badge) ─────────────
//   const lastReadSentRef = useRef("")

//   const markRead = useCallback(async () => {
//     if (!open || document.hidden || !stickToBottomRef.current) return

//     const custnmbr = localStorage.getItem("custnmbr")
//     const userId = Number(localStorage.getItem("UserID"))
//     const upToMessageId = Math.max(
//       0,
//       ...messages
//         .filter((m) => m.status !== "sending" && m.status !== "failed")
//         .map((m) => Number(m.id) || 0),
//     )
//     const key = `${custnmbr}:${userId}:${upToMessageId}`
//     if (!custnmbr || !userId || !upToMessageId || lastReadSentRef.current === key) return

//     lastReadSentRef.current = key
//     try {
//       await dispatch(updateChatRead({ custnmbr, userId, upToMessageId })).unwrap()
//       dispatch(GetMessageunreadCount(custnmbr))
//     } catch {
//       lastReadSentRef.current = "" // retry next time
//     }
//   }, [open, messages, dispatch])

//   useEffect(() => {
//     markRead()
//     document.addEventListener("visibilitychange", markRead)
//     return () => document.removeEventListener("visibilitychange", markRead)
//   }, [markRead])

//   function openMessageInfo(item) {
//     setInfoMessage(item)
//     dispatch(GetMessageReaders(item.id))
//   }

//   // Track whether the user is near the bottom of the list
//   function handleMessageAreaScroll() {
//     const el = messageAreaRef.current
//     if (!el) return

//     stickToBottomRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80
//     markRead()
//   }

//   // Jump to the bottom on a new message, or stay there if already at the bottom
//   useEffect(() => {
//     const el = messageAreaRef.current
//     if (!el || loading) return

//     // temp (sending / failed) ids are not numbers, so they count as 0
//     const latestId = Math.max(0, ...messages.map((m) => Number(m.id) || 0))
//     if (latestId > lastSeenIdRef.current) stickToBottomRef.current = true
//     lastSeenIdRef.current = latestId

//     if (stickToBottomRef.current) el.scrollTop = el.scrollHeight
//   }, [messages, open, loading])

//   useEffect(() => {
//     if (!messageInputRef.current) return

//     const input = messageInputRef.current
//     input.style.height = "auto"
//     input.style.height = `${Math.min(input.scrollHeight, 72)}px`
//     input.style.overflowY = input.scrollHeight > 72 ? "auto" : "hidden"
//   }, [message])

//   function confirmClearChat() {
//     // NOTE: this only clears local state. Add a delete API call here if the
//     // chat should really be removed from the database, otherwise the next
//     // poll will bring the messages back.
//     setMessages([])
//     setInfoMessage(null)
//     setSearchQuery("")
//     setSearchOpen(false)
//     setClearDialogOpen(false)
//   }

//   // ───────────── POST: text only, or file (with optional text) ─────────────
//   async function handleSend() {
//     if (!canSend) return

//     const text = message.trim()
//     const file = selectedFile

//     // Read localStorage inside the handler so it never runs during SSR
//     const custnmbr = localStorage.getItem("custnmbr")
//     const userId = Number(localStorage.getItem("UserID")) // API expects a number
//     const senderName = localStorage.getItem("name") || previewUser.name

//     const tempId = `temp-${Date.now()}`
//     const previewUrl = file ? URL.createObjectURL(file) : ""

//     // Always jump to the bottom after the user sends a message
//     stickToBottomRef.current = true

//     // Optimistic bubble with the "sending" clock icon
//     setMessages((currentMessages) => [
//       ...currentMessages,
//       {
//         id: tempId,
//         afterId: Math.max(0, ...currentMessages.map((m) => Number(m.id) || 0)),
//         senderId: userId,
//         senderName,
//         senderRoleKey: previewUser.roleKey,
//         senderAccountStatus: "active",
//         senderAvatar: previewUser.avatar,
//         type: "sent",
//         text,
//         status: "sending",
//         createdAt: new Date().toISOString(),
//         attachments: file
//           ? [{ id: tempId, fileName: file.name, url: previewUrl, kind: getFileKind(file.name, file.type) }]
//           : [],
//       },
//     ])
//     setMessage("")
//     setSelectedFile(null)
//     setError("")
//     setIsSending(true)

//     const setStatus = (status) =>
//       setMessages((currentMessages) =>
//         currentMessages.map((item) => (item.id === tempId ? { ...item, status } : item)),
//       )

//     try {
//       if (file) {
//         const data = await dispatch(
//           ChatFileUpload({ custnmbr, userId, file, messageText: text }),
//         ).unwrap()
//         toast.success("File uploaded successfully.")
//         // The server added items to the cart, so refresh the cart count
//         if (data?.cart?.addedCount > 0) fetchCustomerCart()
//       } else {
//         await dispatch(PostMessages({ data: { custnmbr, userId, messageText: text } })).unwrap()
//       }
//       setStatus("sent")
//     } catch (err) {
//       // Red failed icon on the bubble, and keep the input so the user can retry
//       setStatus("failed")
//       if (file) toast.error("Failed to upload file.")
//       setError(typeof err === "string" ? err : err?.message || "Failed to send message.")
//       setMessage(text)
//       setSelectedFile(file)
//       setIsSending(false)
//       return
//     }

//     setIsSending(false)

//     // POST done -> GET again; the saved message (and the reply) replace the temp bubble
//     await loadMessages()
//     if (previewUrl) setTimeout(() => URL.revokeObjectURL(previewUrl), 5000)
//   }

//   function handleSelectedFile(event) {
//     const file = event.target.files?.[0]
//     if (file) setSelectedFile(file) // a new pick replaces the old one
//     event.target.value = "" // allows picking the same file again
//   }

//   // ───────────── Voice recording ─────────────
//   async function toggleRecording() {
//     if (isRecording) {
//       recorderRef.current?.stop()
//       return
//     }

//     setError("")
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
//       const recorder = new MediaRecorder(stream)
//       const chunks = []

//       recorder.ondataavailable = (event) => chunks.push(event.data)
//       recorder.onstop = () => {
//         const type = recorder.mimeType.split(";")[0] || "audio/webm"
//         const extension = type.includes("mp4") ? "m4a" : type.includes("ogg") ? "ogg" : "webm"
//         setSelectedFile(new File(chunks, `voice-${Date.now()}.${extension}`, { type }))
//         stream.getTracks().forEach((track) => track.stop())
//         recorderRef.current = null
//         setIsRecording(false)
//       }

//       recorderRef.current = recorder
//       recorder.start()
//       setIsRecording(true)
//     } catch {
//       setError("Cannot record. Please allow microphone access.")
//     }
//   }

//   const chatBoxClass = fullscreen
//     ? "relative flex h-full min-h-0 flex-col overflow-hidden bg-background"
//     : "fixed bottom-0 right-6 z-50 flex h-[620px] w-[430px] flex-col overflow-hidden rounded-t-xl border bg-background shadow-2xl"
//   const normalizedSearchQuery = searchQuery.trim().toLowerCase()
//   const visibleMessages = normalizedSearchQuery
//     ? messages.filter((item) => {
//         const text = item.text ?? ""
//         const attachmentText = (item.attachments ?? [])
//           .map((attachment) => attachment.fileName)
//           .join(" ")

//         return `${text} ${attachmentText}`.toLowerCase().includes(normalizedSearchQuery)
//       })
//     : messages
//   const currentUser = previewUser
//   const loadingOlder = false
//   const clearError = ""
//   const isClearing = false
//   const iconButtonClass =
//     "grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-8"

//   return (
//     <>
//       <Dialog
//         open={clearDialogOpen}
//         onOpenChange={(nextOpen) => {
//           if (!isClearing) setClearDialogOpen(nextOpen)
//         }}
//       >
//         <DialogContent showCloseButton={!isClearing}>
//           <DialogHeader>
//             <DialogTitle>Clear all chats?</DialogTitle>
//             <DialogDescription>
//               This permanently deletes every message for all users from the
//               database. This action cannot be undone.
//             </DialogDescription>
//           </DialogHeader>

//           {clearError ? (
//             <div role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive">
//               {clearError}
//             </div>
//           ) : null}

//           <DialogFooter>
//             <Button type="button" variant="outline" disabled={isClearing} onClick={() => setClearDialogOpen(false)}>
//               Cancel
//             </Button>
//             <Button type="button" variant="destructive" disabled={isClearing} onClick={confirmClearChat}>
//               {isClearing ? <Loader2 className="animate-spin" /> : null}
//               {isClearing ? "Clearing..." : "Confirm"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {open ? (
//         <div className={chatBoxClass}>
//           {!fullscreen && (
//             <div className="flex items-center justify-between border-b bg-muted/40 px-4 py-3">
//               <div className="flex min-w-0 items-center gap-3">
//                 <img src={getAvatar(currentUser)} alt={t("customer")} className="h-9 w-9 rounded-full object-cover" />
//                 <div className="min-w-0">
//                   <h3 className="truncate font-semibold">{t("newMessage")}</h3>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2">
//                 <Link href="/messages">
//                   <button type="button" className="rounded-md p-1 hover:bg-muted" aria-label={t("openMessagesPage")}>
//                     <Maximize2 className="h-4 w-4" />
//                   </button>
//                 </Link>

//                 <button type="button" onClick={() => setOpen(false)} className="rounded-md p-1 hover:bg-muted" aria-label={t("closeChat")}>
//                   <X className="h-5 w-5" />
//                 </button>
//               </div>
//             </div>
//           )}

//           <div
//             ref={messageAreaRef}
//             onScroll={handleMessageAreaScroll}
//             className={`min-h-0 flex-1 overflow-y-auto px-2 py-3 sm:px-5 sm:py-4 ${loading ? "flex flex-col" : ""}`}
//           >
//             {searchOpen && (
//               <div className="sticky top-0 z-10 -mx-2 mb-3 border-b bg-background/95 px-2 pb-3 backdrop-blur sm:-mx-5 sm:px-5">
//                 <div className="flex min-h-10 items-center gap-2 rounded-full border bg-muted/35 px-3">
//                   <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
//                   <input
//                     ref={searchInputRef}
//                     value={searchQuery}
//                     onChange={(event) => setSearchQuery(event.target.value)}
//                     placeholder="Search messages"
//                     className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
//                   />
//                   <button
//                     type="button"
//                     className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
//                     aria-label="Close search"
//                     onClick={() => {
//                       setSearchOpen(false)
//                       setSearchQuery("")
//                     }}
//                   >
//                     <X className="h-4 w-4" />
//                   </button>
//                 </div>
//               </div>
//             )}
//             {loading ? (
//               <LoadingState className="flex-1">Loading messages...</LoadingState>
//             ) : visibleMessages.length === 0 ? (
//               <div className="flex h-full items-center justify-center px-8 text-center text-sm text-muted-foreground">
//                 {normalizedSearchQuery
//                   ? "No messages found."
//                   : "Start a team conversation between store managers and employees."}
//               </div>
//             ) : (
//               <div className="flex min-h-full flex-col">
//                 {loadingOlder && (
//                   <div className="flex justify-center pb-3 text-muted-foreground">
//                     <Loader2 className="h-4 w-4 animate-spin" />
//                   </div>
//                 )}

//                 <div className="mt-auto space-y-4 sm:space-y-5">
//                   {visibleMessages.map((item, index) => {
//                     const previous = visibleMessages[index - 1]
//                     const isNewDay =
//                       !previous ||
//                       new Date(previous.createdAt).toDateString() !== new Date(item.createdAt).toDateString()

//                     return (
//                       <Fragment key={item.id}>
//                         {isNewDay && (
//                           <div className="flex items-center gap-2 sm:gap-3">
//                             <div className="h-px flex-1 bg-border" />
//                             <span className="text-xs font-semibold text-muted-foreground">
//                               {formatDate(item.createdAt)}
//                             </span>
//                             <div className="h-px flex-1 bg-border" />
//                           </div>
//                         )}

//                         <div
//                           className={`flex min-w-0 gap-2 sm:gap-3 ${item.type === "sent" ? "justify-end" : "items-start"}`}
//                         >
//                           {item.type === "received" && (
//                             <img
//                               src={item.senderAvatar || fallbackAvatar}
//                               alt={item.senderName || t("customer")}
//                               className="h-8 w-8 shrink-0 rounded-full object-cover sm:h-10 sm:w-10"
//                             />
//                           )}

//                           {item.type === "sent" && item.status === "sent" && (
//                             <button
//                               type="button"
//                               onClick={() => openMessageInfo(item)}
//                               aria-label="Message info"
//                               title="Message info"
//                               className="grid size-7 shrink-0 place-items-center self-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
//                             >
//                               <EllipsisVertical className="h-4 w-4" />
//                             </button>
//                           )}

//                           <div
//                             className={`min-w-0 max-w-[82%] sm:max-w-[520px] ${
//                               item.type === "sent"
//                                 ? "rounded-2xl bg-primary px-3 py-2 text-primary-foreground sm:px-4"
//                                 : "rounded-2xl bg-muted px-3 py-2 sm:px-4"
//                             }`}
//                           >
//                             {item.type !== "sent" && (
//                               <div className="mb-1 flex min-w-0 items-baseline gap-2 leading-5 justify-between">
//                                 <span className="truncate text-sm font-semibold text-foreground">
//                                   {item.senderName || t("customer")}
//                                 </span>
//                                 {item.senderAccountStatus === "removed" ? (
//                                   <Badge variant="destructive" className="shrink-0 text-[10px]">
//                                     Removed
//                                   </Badge>
//                                 ) : item.senderAccountStatus === "inactive" ? (
//                                   <Badge variant="outline" className="shrink-0 text-[10px] text-muted-foreground">
//                                     Inactive
//                                   </Badge>
//                                 ) : item.senderRoleKey ? (
//                                   <span className="shrink-0 text-[11px] font-normal text-muted-foreground">
//                                     ~ {formatRole(item.senderRoleKey)}
//                                   </span>
//                                 ) : null}
//                               </div>
//                             )}

//                             {item.text && (
//                               <p className="whitespace-pre-line break-words text-sm leading-relaxed">{item.text}</p>
//                             )}

//                             {item.attachments?.length > 0 && (
//                               <div className="mt-2 space-y-2">
//                                 {item.attachments.map((attachment) => (
//                                   <Attachment key={attachment.id} attachment={attachment} sent={item.type === "sent"} />
//                                 ))}
//                               </div>
//                             )}

//                             <div
//                               className={`mt-1 flex items-center justify-end gap-2 text-[11px] ${
//                                 item.type === "sent" ? "text-primary-foreground/70" : "text-muted-foreground"
//                               }`}
//                             >
//                               <span>
//                                 {formatDate(item.createdAt)} - {formatTime(item.createdAt)}
//                               </span>
//                               {item.type === "sent" && <MessageStatus status={item.status} />}
//                             </div>
//                           </div>

//                           {/* {item.type === "received" && item.status === "sent" && (
//                             <button
//                               type="button"
//                               onClick={() => openMessageInfo(item)}
//                               aria-label="Message info"
//                               title="Message info"
//                               className="grid size-7 shrink-0 place-items-center self-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
//                             >
//                               <EllipsisVertical className="h-4 w-4" />
//                             </button>
//                           )} */}

//                         </div>
//                       </Fragment>
//                     )
//                   })}
//                 </div>
//               </div>
//             )}
//           </div>

//           {infoMessage && (
//             <MessageInfo
//               key={infoMessage.id}
//               message={infoMessage}
//               onClose={() => setInfoMessage(null)}
//             />
//           )}

//           <div className="shrink-0 border-t bg-background px-1.5 py-1.5 sm:px-3 sm:py-2">
//             {error && <div className="px-2 pb-2 text-xs font-medium text-destructive">{error}</div>}

//             {isRecording && (
//               <p role="status" className="px-2 pb-2 text-xs font-medium text-destructive">
//                 Recording… tap the stop button to finish.
//               </p>
//             )}

//             {selectedFile && (
//               <div className="flex px-2 pb-2">
//                 <button
//                   type="button"
//                   onClick={() => setSelectedFile(null)}
//                   className="flex max-w-[240px] items-center gap-2 rounded-full border bg-muted/60 px-3 py-1.5 text-xs"
//                   title="Remove file"
//                 >
//                   <Paperclip className="h-3.5 w-3.5 shrink-0" />
//                   <span className="truncate">{selectedFile.name}</span>
//                   <X className="h-3.5 w-3.5 shrink-0" />
//                 </button>
//               </div>
//             )}

//             <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
//               <div className="flex min-h-11 min-w-0 flex-1 items-center gap-1 rounded-full border bg-muted/35 px-1.5 py-1.5 focus-within:ring-2 focus-within:ring-primary/30 sm:px-2">
//                 <button
//                   type="button"
//                   className={iconButtonClass}
//                   aria-label={t("attachFile")}
//                   onClick={() => attachmentInputRef.current?.click()}
//                 >
//                   <Paperclip className="h-4 w-4 sm:h-5 sm:w-5" />
//                 </button>
//                 {/* No "accept" and no "multiple": any file type, one at a time */}
//                 <input ref={attachmentInputRef} type="file" className="hidden" onChange={handleSelectedFile} />

//                 <textarea
//                   ref={messageInputRef}
//                   value={message}
//                   onChange={(e) => setMessage(e.target.value)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" && !e.shiftKey) {
//                       e.preventDefault()
//                       handleSend()
//                     }
//                   }}
//                   placeholder={t("writeMessage")}
//                   rows={1}
//                   className="no-scrollbar min-h-8 min-w-0 flex-1 resize-none bg-transparent px-1 py-1.5 text-sm leading-5 outline-none placeholder:text-muted-foreground [overflow-wrap:anywhere]"
//                 />

//                 <button
//                   type="button"
//                   className={`${iconButtonClass} ${isRecording ? "text-destructive" : ""}`}
//                   aria-label={isRecording ? "Stop recording" : "Record voice message"}
//                   onClick={toggleRecording}
//                 >
//                   {isRecording ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4 sm:h-5 sm:w-5" />}
//                 </button>

//                 <button
//                   type="button"
//                   className={iconButtonClass}
//                   aria-label={t("openCamera")}
//                   onClick={() => cameraInputRef.current?.click()}
//                 >
//                   <Camera className="h-4 w-4 sm:h-5 sm:w-5" />
//                 </button>
//                 <input
//                   ref={cameraInputRef}
//                   type="file"
//                   accept="image/*"
//                   capture="environment"
//                   className="hidden"
//                   onChange={handleSelectedFile}
//                 />
//               </div>

//               <button
//                 type="button"
//                 onClick={handleSend}
//                 className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:opacity-60 sm:size-11"
//                 disabled={!canSend}
//                 aria-label={t("sendMessage")}
//               >
//                 {isSending ? (
//                   <Loader2 className="h-4 w-4 animate-spin sm:h-5 sm:w-5" />
//                 ) : (
//                   <Send className="h-4 w-4 sm:h-5 sm:w-5" />
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       ) : (
//         !fullscreen && (
//           <button
//             type="button"
//             onClick={() => setOpen(true)}
//             className="fixed bottom-0 right-6 z-50 flex w-[280px] items-center justify-between rounded-t-xl border bg-background px-4 py-2 shadow-lg"
//           >
//             <div className="flex w-full items-center justify-between gap-2">
//               <div className="flex min-w-0 items-center gap-3">
//                 <img src={getAvatar(currentUser)} alt={t("avatar")} className="h-8 w-8 rounded-full object-cover" />
//                 <span className="truncate font-semibold">{t("newMessage")}</span>
//               </div>

//               <ChevronUp className="h-5 w-5 shrink-0" />
//             </div>
//           </button>
//         )
//       )}
//     </>
//   )
// }

"use client"

import { Fragment, useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "sonner"
import {
  ArrowRight,
  ArrowLeft, Camera, CheckCheck, EllipsisVertical, ChevronUp, CircleX, Clock3, FileText, Loader2,
  Maximize2, Mic, Paperclip, Search, Send, Square, X,
} from "lucide-react"

import { useCart } from "@/app/context/app-context"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LoadingState } from "@/components/ui/loading-state"
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog"
import { ChatFileUpload, PostMessages, updateChatRead } from "../../redux/slices/postSlice"
import { GetItems, GetMessageReaders, GetMessageslist, GetMessageunreadCount } from "../../redux/slices/getSlice"
import ItemImage from "@/components/myorders/ItemImage"
import { AlertTriangle, Package2 } from "lucide-react"
import { findCatalogProduct } from "@/lib/catalog-products"
import { getCategoryPlaceholderImage } from "@/lib/category-placeholder-images"
import { resolveItemImageUrl } from "@/lib/api/itemsApi"

const API_ORIGIN = "https://crateapi.bexlgems.com"

// How often to check for new messages (ms)
const POLL_INTERVAL = 5000

function formatTime(value) {
  if (!value) return ""

  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value))
}

function formatDate(value) {
  if (!value) return ""

  const date = new Date(value)
  const today = new Date()

  if (date.toDateString() === today.toDateString()) return "Today"

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
  }).format(date)
}

function InitialsAvatar({ name, className }) {
  const initials = name?.trim().split(/\s+/).slice(0, 2)
    .map((part) => Array.from(part)[0]).join("").toUpperCase() || "?"

  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full bg-brand text-sm font-semibold text-brand-foreground ${className}`}>
      {initials}
    </span>
  )
}

function formatRole(roleKey) {
  return String(roleKey ?? "")
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

// The API can return a localhost or relative file URL; point it at the API server
function toFileUrl(url) {
  return String(url ?? "")
    .replace(/^https?:\/\/localhost(:\d+)?/i, API_ORIGIN)
    .replace(/^http:\/\/crateapi\.bexlgems\.com/i, API_ORIGIN)
    .replace(/^\//, `${API_ORIGIN}/`)
}

// Decide how to show a file: image, audio, video or plain file
function getFileKind(name = "", mimeType = "") {
  const lower = name.toLowerCase()
  if (lower.startsWith("voice-") || mimeType.startsWith("audio/") || /\.(mp3|wav|m4a|ogg|aac)$/.test(lower)) return "audio"
  if (mimeType.startsWith("image/") || /\.(png|jpe?g|gif|webp|bmp)$/.test(lower)) return "image"
  if (mimeType.startsWith("video/") || /\.(mp4|mov|webm)$/.test(lower)) return "video"
  return "file"
}

// Map the API role code to a readable key (extend as needed)
const roleKeyMap = {
  O: "owner",
  S: "store-manager",
  T: "territory-manager",
  E: "employee",
  D: "department-manager",
  A: "area-manager",
}

// Convert one API row into the shape the UI renders.
function mapApiMessage(row, currentUserId) {
  return {
    id: row.messageId,
    senderId: row.userId,
    senderName: row.senderName,
    senderRoleKey:
      roleKeyMap[row.senderRoles] ?? String(row.senderRoles ?? "").toLowerCase(),
    senderAccountStatus: "active",
    type: Number(row.userId) === currentUserId ? "sent" : "received",
    text: row.messageText ?? "",
    status: "sent",
    createdAt: row.createdDTS,
    attachments: row.attachmentUrl
      ? [{
          id: row.messageId,
          fileName: row.attachmentName || "Attachment",
          url: toFileUrl(row.attachmentUrl),
          kind: getFileKind(row.attachmentName || row.attachmentUrl),
        }]
      : [],
  }
}

// True when the server list already has the bubble that is still "sending"
function isSavedOnServer(pending, fetched) {
  return fetched.some(
    (row) =>
      row.type === "sent" &&
      Number(row.id) > pending.afterId &&
      row.text === pending.text &&
      (row.attachments[0]?.fileName ?? "") === (pending.attachments[0]?.fileName ?? ""),
  )
}

const previewUser = {
  id: 1,
  name: "Crate Inc",
  roleKey: "store-manager",
}

function MessageStatus({ status }) {
  if (status === "failed") {
    return (
      <span className="inline-flex items-center text-destructive" title="Failed">
        <CircleX className="h-3.5 w-3.5" />
      </span>
    )
  }

  if (status === "sending") {
    return (
      <span className="inline-flex items-center" title="Sending">
        <Clock3 className="h-3.5 w-3.5" />
      </span>
    )
  }

  return (
    <span className="inline-flex items-center" title="Sent">
      <CheckCheck className="h-3.5 w-3.5" />
    </span>
  )
}

function Attachment({ attachment, sent }) {
  const { url, fileName, kind } = attachment

  if (kind === "audio") {
    return <audio controls preload="metadata" src={url} className="w-60 max-w-full" />
  }
  if (kind === "video") {
    return <video controls preload="metadata" src={url} className="max-h-56 w-full rounded-lg" />
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className={`block overflow-hidden rounded-lg border ${
        sent ? "border-primary-foreground/20 bg-primary-foreground/10" : "border-border bg-background"
      }`}
    >
      {kind === "image" ? (
        <img src={url} alt={fileName} className="max-h-56 w-full object-cover" />
      ) : (
        <span className="flex items-center gap-2 px-3 py-2 text-xs">
          <FileText className="h-4 w-4 shrink-0" />
          <span className="truncate">{fileName}</span>
        </span>
      )}
    </a>
  )
}
// function getAvatarColor(name = "") {
//   const index = name.trim().toUpperCase().charCodeAt(0) - 65
//   if (!(index >= 0 && index < 26)) return "#64748b" // numbers, symbols, empty
//   return `hsl(${(index * 137) % 360} 65% 30%)`
// }

function ReaderRow({ user }) {
  const role = formatRole(roleKeyMap[user.roles] ?? user.roles)

  return (
    <li className="flex items-center gap-3 border-b px-4 py-3">
      <InitialsAvatar name={user.name} className="size-10" />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">{user.name}</p>
        <p className="text-xs text-muted-foreground">{role}</p>
      </div>
    </li>
  )
}

// WhatsApp style "Message info" panel
function MessageInfo({ message, onClose }) {
  const { messageReadersData, messageReadersLoading, messageReadersError } = useSelector(
    (state) => state.getSlice,
  )
  const [showRemaining, setShowRemaining] = useState(false)
  const readBy = messageReadersData?.readBy ?? []
  const notReadBy = messageReadersData?.notReadBy ?? []

  return (
    <aside
      aria-label="Message info"
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      className="absolute inset-y-0 right-0 z-20 flex w-full flex-col border-l bg-background shadow-xl sm:w-80"
    >
      <div className="flex items-center gap-3 border-b px-3 py-3">
        <button type="button" autoFocus onClick={onClose} aria-label="Close message info" className="rounded-full p-1 hover:bg-muted">
          <ArrowRight className="h-5 w-5" />
        </button>
        <h3 className="font-semibold">Message info</h3>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="flex justify-end border-b bg-muted/40 p-4">
          <MessageBubble message={message} issue={parseItemIssue(message.text)} showTail className="max-w-full" />
        </div>

        {messageReadersLoading ? (
          <LoadingState>Loading...</LoadingState>
        ) : messageReadersError ? (
          <p role="alert" className="p-4 text-sm text-destructive">Could not load message info.</p>
        ) : messageReadersData ? (
          <>
            <div className="flex items-center justify-between border-b px-4 py-3">
              <span className="text-sm font-semibold text-brand">Seen by ({readBy.length})</span>
              <CheckCheck className="h-4 w-4 text-brand" />
            </div>

            {readBy.length > 0 ? (
              <ul>{readBy.map((user) => <ReaderRow key={user.userId} user={user} />)}</ul>
            ) : (
              <p className="px-4 py-3 text-sm text-muted-foreground">No one has read this yet.</p>
            )}

            {notReadBy.length > 0 && (
              <>
                <button
                  type="button"
                  aria-expanded={showRemaining}
                  onClick={() => setShowRemaining((value) => !value)}
                  className="w-full px-4 py-3 text-left text-sm text-muted-foreground hover:bg-muted"
                >
                  {notReadBy.length} remaining
                </button>
                {showRemaining && (
                  <ul>{notReadBy.map((user) => <ReaderRow key={user.userId} user={user} />)}</ul>
                )}
              </>
            )}
          </>
        ) : null}
      </div>
    </aside>
  )
}

// Reads the plain-text "Item issue reported" message. Returns null for normal messages.
function parseItemIssue(text = "") {
  const lines = String(text).split("\n").map((line) => line.trim()).filter(Boolean)
  if (!/^item issue reported$/i.test(lines[0] ?? "")) return null

  const [, name, itemNumber] = lines[1]?.match(/^(.*?)\s*\(Item\s+([^)]+)\)$/i) ?? []
  if (!name) return null

  const find = (pattern) => lines.find((line) => pattern.test(line)) ?? ""
  const [, brand = "", packSize = ""] = find(/^Brand:/i).match(/^Brand:\s*(.*?)\s*\|\s*Pack size:\s*(.*)$/i) ?? []
  const orderTags = find(/^Order\s*#/i).split("|").map((tag) => tag.trim()).filter(Boolean)
  const reviewIndex = lines.findIndex((line) => /^Review:/i.test(line))
  const review = reviewIndex < 0 ? "" : lines.slice(reviewIndex).join("\n").replace(/^Review:\s*/i, "")

  return { name, itemNumber, brand, packSize, orderTags, review }
}

function ItemIssueImage({ itemNumber, name }) {
  const dispatch = useDispatch()
  const { itemsData, itemsStatus } = useSelector((state) => state.getSlice)

  useEffect(() => {
    if (itemsStatus === "idle") dispatch(GetItems())
  }, [itemsStatus, dispatch])

  const key = (value) => String(value ?? "").trim().toUpperCase()
  const entry = (itemsData ?? []).find((row) => key(row.ITEMNMBR || row.itemnmbr) === key(itemNumber))

  const item = {
    itemNumber,
    name,
    category: entry?.MainGroup || entry?.mainGroup || "",
    subcategory: entry?.["Sub-Group"] || entry?.subGroup || entry?.SubGroup || "",
    image: entry?.image || entry?.Image || entry?.IMAGE || "",
  }

  return <ItemImage item={item} className="size-16 rounded-xl" />
}

function ItemIssueCard({ issue, attachments = [] }) {
  const photo = attachments.find((attachment) => attachment.kind === "image")
  const others = attachments.filter((attachment) => attachment !== photo)

  return (
    <>
      <div className="flex items-center gap-2 bg-red-100 px-4 py-2.5 text-sm font-semibold text-red-700 dark:bg-red-950 dark:text-red-300">
        <AlertTriangle aria-hidden="true" className="size-4 shrink-0" />
        Item issue reported
      </div>

      <div className="space-y-3 px-4 pt-3">
        <div className="flex items-start gap-3">
          <ItemIssueImage itemNumber={issue.itemNumber} name={issue.name} />
          <div className="min-w-0 break-words">
            <p className="text-sm font-bold leading-snug">{issue.name}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {[issue.brand, issue.packSize].filter(Boolean).join(" · ")}
            </p>
            {issue.itemNumber && <p className="text-xs text-muted-foreground">Item {issue.itemNumber}</p>}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {issue.orderTags.map((tag) => (
            <span key={tag} className="rounded-md bg-muted px-2 py-1 text-[11px] font-medium">{tag}</span>
          ))}
        </div>

        {(issue.review || photo) && (
          <div className="flex items-start justify-between gap-3 rounded-lg border-l-4 border-brand bg-muted/60 p-3">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wide">Review</p>
              {issue.review && (
                <p className="mt-1 whitespace-pre-line break-words text-sm italic">“{issue.review}”</p>
              )}
            </div>
            {photo && (
              <a href={photo.url} target="_blank" rel="noreferrer" className="shrink-0">
                <img src={photo.url} alt={photo.fileName} className="size-16 rounded-lg object-cover" />
              </a>
            )}
          </div>
        )}

        {others.map((attachment) => (
          <Attachment key={attachment.id} attachment={attachment} sent={false} />
        ))}
      </div>
    </>
  )
}

function MessageBubble({ message, issue, showTail, className, children }) {
  const isSent = message.type === "sent"
  const tailFill = issue
    ? (children ? "fill-card" : "fill-red-100 dark:fill-red-950")
    : (isSent ? "fill-primary" : "fill-muted")

  return (
    <div className={`relative min-w-0 ${className} ${issue ? "w-[360px]" : ""}`}>
      {showTail && (
        <svg
          aria-hidden="true"
          viewBox="0 0 10 10"
          className={`pointer-events-none absolute top-0 size-2.5 ${
            isSent ? "left-full -ml-px -scale-x-100" : "right-full -mr-px"
          } ${tailFill} ${issue ? "stroke-border" : ""}`}
        >
          <path
            d={issue
              ? "M10 .5H2C.9 .5 .6 1.4 1.45 2.05C4.8 4.6 9.5 5.4 9.5 9.25H10"
              : "M10 0H2C.9 0 .6 .9 1.45 1.55C4.8 4.1 9 4.9 9 8.75V10H10Z"}
          />
        </svg>
      )}
      <div
        className={`rounded-2xl ${showTail ? (isSent ? "rounded-tr-none" : "rounded-tl-none") : ""} ${
          issue
            ? "overflow-hidden border bg-card pb-2 text-card-foreground shadow-sm"
            : isSent
              ? "bg-primary px-3 py-2 text-primary-foreground sm:px-4"
              : "bg-muted px-3 py-2 sm:px-4"
        }`}
      >
        {children}

        {issue ? (
          <ItemIssueCard issue={issue} attachments={message.attachments} />
        ) : (
          <>
            {message.text && (
              <p className="whitespace-pre-line break-words text-sm leading-relaxed">{message.text}</p>
            )}
            {message.attachments?.length > 0 && (
              <div className="mt-2 space-y-2">
                {message.attachments.map((attachment) => (
                  <Attachment key={attachment.id} attachment={attachment} sent={isSent} />
                ))}
              </div>
            )}
          </>
        )}

        <div
          className={`mt-1 flex items-center justify-end gap-2 text-[11px] ${
            issue ? "px-4 text-muted-foreground" : isSent ? "text-primary-foreground/70" : "text-muted-foreground"
          }`}
        >
          <span>
            {issue ? formatTime(message.createdAt) : `${formatDate(message.createdAt)} - ${formatTime(message.createdAt)}`}
          </span>
          {isSent && <MessageStatus status={message.status} />}
        </div>
      </div>
    </div>
  )
}

export default function Messages({ fullscreen = false }) {
  const t = useTranslations("messages")
  const dispatch = useDispatch()
  const { fetchCustomerCart } = useCart()
  const [open, setOpen] = useState(fullscreen)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedFile, setSelectedFile] = useState(null) // single file only
  const [isRecording, setIsRecording] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [clearDialogOpen, setClearDialogOpen] = useState(false)
  const [error, setError] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [infoMessage, setInfoMessage] = useState(null) // message shown in "Message info"
  const messageAreaRef = useRef(null)
  const messageInputRef = useRef(null)
  const searchInputRef = useRef(null)
  const attachmentInputRef = useRef(null)
  const cameraInputRef = useRef(null)
  const recorderRef = useRef(null)
  const isFetchingRef = useRef(false) // prevents overlapping GET calls
  const stickToBottomRef = useRef(true) // true while the user is near the bottom
  const lastSeenIdRef = useRef(0) // newest server message id already shown

  // Text OR file is enough to enable the Send button
  const canSend = Boolean(message.trim() || selectedFile) && !isSending && !isRecording

  // ───────────── GET: reusable loader (mount, after POST, polling) ─────────────
  const loadMessages = useCallback(
    async (showLoader = false) => {
      if (isFetchingRef.current) return
      isFetchingRef.current = true

      const custnmbr = localStorage.getItem("custnmbr")
      const currentUserId = Number(localStorage.getItem("UserID"))

      try {
        const list = await dispatch(GetMessageslist(custnmbr)).unwrap()

        const fetched = (Array.isArray(list) ? [...list] : [])
          .sort((a, b) => new Date(a.createdDTS) - new Date(b.createdDTS))
          .map((row) => mapApiMessage(row, currentUserId))

        setMessages((current) => {
          // keep local bubbles that are still sending or failed
          const pending = current.filter(
            (m) =>
              m.status === "failed" ||
              (m.status === "sending" && !isSavedOnServer(m, fetched)),
          )
          const merged = [...fetched, ...pending]

          // skip the re-render if nothing changed
          const same =
            current.length === merged.length &&
            current.every(
              (m, i) =>
                m.id === merged[i].id &&
                m.text === merged[i].text &&
                m.status === merged[i].status,
            )

          return same ? current : merged
        })
      } catch (err) {
        // Only show load errors for the first load, not for every poll
        if (showLoader) {
          setError(typeof err === "string" ? err : err?.message || "Failed to load messages.")
        }
      } finally {
        isFetchingRef.current = false
        if (showLoader) setLoading(false)
      }
    },
    [dispatch],
  )

  // Initial load
  useEffect(() => {
    loadMessages(true)
  }, [loadMessages])

  // Polling for "real-time" updates (only while the tab is visible)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!document.hidden) loadMessages()
    }, POLL_INTERVAL)

    // Refresh immediately when the user comes back to the tab
    function handleVisibility() {
      if (!document.hidden) loadMessages()
    }
    document.addEventListener("visibilitychange", handleVisibility)

    return () => {
      clearInterval(interval)
      document.removeEventListener("visibilitychange", handleVisibility)
    }
  }, [loadMessages])

  useEffect(() => {
    function handleSearch() {
      setSearchOpen(true)
      requestAnimationFrame(() => searchInputRef.current?.focus())
    }

    function handleClear() {
      setClearDialogOpen(true)
    }

    window.addEventListener("aloha-messages-search", handleSearch)
    window.addEventListener("aloha-messages-clear", handleClear)

    return () => {
      window.removeEventListener("aloha-messages-search", handleSearch)
      window.removeEventListener("aloha-messages-clear", handleClear)
    }
  }, [])

  // Turn the mic off if the user leaves the page while recording
  useEffect(() => () => {
    const recorder = recorderRef.current
    if (!recorder) return
    recorder.onstop = null
    recorder.stream.getTracks().forEach((track) => track.stop())
  }, [])

  // ───────────── Mark chat as read (then refresh the unread badge) ─────────────
  const lastReadSentRef = useRef("")

  const markRead = useCallback(async () => {
    if (!open || document.hidden || !stickToBottomRef.current) return

    const custnmbr = localStorage.getItem("custnmbr")
    const userId = Number(localStorage.getItem("UserID"))
    const upToMessageId = Math.max(
      0,
      ...messages
        .filter((m) => m.status !== "sending" && m.status !== "failed")
        .map((m) => Number(m.id) || 0),
    )
    const key = `${custnmbr}:${userId}:${upToMessageId}`
    if (!custnmbr || !userId || !upToMessageId || lastReadSentRef.current === key) return

    lastReadSentRef.current = key
    try {
      await dispatch(updateChatRead({ custnmbr, userId, upToMessageId })).unwrap()
      dispatch(GetMessageunreadCount(custnmbr))
    } catch {
      lastReadSentRef.current = "" // retry next time
    }
  }, [open, messages, dispatch])

  useEffect(() => {
    markRead()
    document.addEventListener("visibilitychange", markRead)
    return () => document.removeEventListener("visibilitychange", markRead)
  }, [markRead])

  function openMessageInfo(item) {
    setInfoMessage(item)
    dispatch(GetMessageReaders(item.id))
  }

  // Track whether the user is near the bottom of the list
  function handleMessageAreaScroll() {
    const el = messageAreaRef.current
    if (!el) return

    stickToBottomRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80
    markRead()
  }

  // Jump to the bottom on a new message, or stay there if already at the bottom
  useEffect(() => {
    const el = messageAreaRef.current
    if (!el || loading) return

    // temp (sending / failed) ids are not numbers, so they count as 0
    const latestId = Math.max(0, ...messages.map((m) => Number(m.id) || 0))
    if (latestId > lastSeenIdRef.current) stickToBottomRef.current = true
    lastSeenIdRef.current = latestId

    if (stickToBottomRef.current) el.scrollTop = el.scrollHeight
  }, [messages, open, loading])

  useEffect(() => {
    if (!messageInputRef.current) return

    const input = messageInputRef.current
    input.style.height = "auto"
    input.style.height = `${Math.min(input.scrollHeight, 72)}px`
    input.style.overflowY = input.scrollHeight > 72 ? "auto" : "hidden"
  }, [message])

  function confirmClearChat() {
    // NOTE: this only clears local state. Add a delete API call here if the
    // chat should really be removed from the database, otherwise the next
    // poll will bring the messages back.
    setMessages([])
    setInfoMessage(null)
    setSearchQuery("")
    setSearchOpen(false)
    setClearDialogOpen(false)
  }

  // ───────────── POST: text only, or file (with optional text) ─────────────
  async function handleSend() {
    if (!canSend) return

    const text = message.trim()
    const file = selectedFile

    // Read localStorage inside the handler so it never runs during SSR
    const custnmbr = localStorage.getItem("custnmbr")
    const userId = Number(localStorage.getItem("UserID")) // API expects a number
    const senderName = localStorage.getItem("name") || previewUser.name

    const tempId = `temp-${Date.now()}`
    const previewUrl = file ? URL.createObjectURL(file) : ""

    // Always jump to the bottom after the user sends a message
    stickToBottomRef.current = true

    // Optimistic bubble with the "sending" clock icon
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: tempId,
        afterId: Math.max(0, ...currentMessages.map((m) => Number(m.id) || 0)),
        senderId: userId,
        senderName,
        senderRoleKey: previewUser.roleKey,
        senderAccountStatus: "active",
        type: "sent",
        text,
        status: "sending",
        createdAt: new Date().toISOString(),
        attachments: file
          ? [{ id: tempId, fileName: file.name, url: previewUrl, kind: getFileKind(file.name, file.type) }]
          : [],
      },
    ])
    setMessage("")
    setSelectedFile(null)
    setError("")
    setIsSending(true)

    const setStatus = (status) =>
      setMessages((currentMessages) =>
        currentMessages.map((item) => (item.id === tempId ? { ...item, status } : item)),
      )

    try {
      if (file) {
        const data = await dispatch(
          ChatFileUpload({ custnmbr, userId, file, messageText: text }),
        ).unwrap()
        toast.success("File uploaded successfully.")
        // The server added items to the cart, so refresh the cart count
        if (data?.cart?.addedCount > 0) fetchCustomerCart()
      } else {
        await dispatch(PostMessages({ data: { custnmbr, userId, messageText: text } })).unwrap()
      }
      setStatus("sent")
    } catch (err) {
      // Red failed icon on the bubble, and keep the input so the user can retry
      setStatus("failed")
      if (file) toast.error("Failed to upload file.")
      setError(typeof err === "string" ? err : err?.message || "Failed to send message.")
      setMessage(text)
      setSelectedFile(file)
      setIsSending(false)
      return
    }

    setIsSending(false)

    // POST done -> GET again; the saved message (and the reply) replace the temp bubble
    await loadMessages()
    if (previewUrl) setTimeout(() => URL.revokeObjectURL(previewUrl), 5000)
  }

  function handleSelectedFile(event) {
    const file = event.target.files?.[0]
    if (file) setSelectedFile(file) // a new pick replaces the old one
    event.target.value = "" // allows picking the same file again
  }

  // ───────────── Voice recording ─────────────
  async function toggleRecording() {
    if (isRecording) {
      recorderRef.current?.stop()
      return
    }

    setError("")
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      const chunks = []

      recorder.ondataavailable = (event) => chunks.push(event.data)
      recorder.onstop = () => {
        const type = recorder.mimeType.split(";")[0] || "audio/webm"
        const extension = type.includes("mp4") ? "m4a" : type.includes("ogg") ? "ogg" : "webm"
        setSelectedFile(new File(chunks, `voice-${Date.now()}.${extension}`, { type }))
        stream.getTracks().forEach((track) => track.stop())
        recorderRef.current = null
        setIsRecording(false)
      }

      recorderRef.current = recorder
      recorder.start()
      setIsRecording(true)
    } catch {
      setError("Cannot record. Please allow microphone access.")
    }
  }

  const chatBoxClass = fullscreen
    ? "relative flex h-full min-h-0 flex-col overflow-hidden bg-background"
    : "fixed bottom-0 right-6 z-50 flex h-[620px] w-[430px] flex-col overflow-hidden rounded-t-xl border bg-background shadow-2xl"
  const normalizedSearchQuery = searchQuery.trim().toLowerCase()
  const visibleMessages = normalizedSearchQuery
    ? messages.filter((item) => {
        const text = item.text ?? ""
        const attachmentText = (item.attachments ?? [])
          .map((attachment) => attachment.fileName)
          .join(" ")

        return `${text} ${attachmentText}`.toLowerCase().includes(normalizedSearchQuery)
      })
    : messages
  const currentUser = previewUser
  const loadingOlder = false
  const clearError = ""
  const isClearing = false
  const iconButtonClass =
    "grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-8"

  return (
    <>
      <Dialog
        open={clearDialogOpen}
        onOpenChange={(nextOpen) => {
          if (!isClearing) setClearDialogOpen(nextOpen)
        }}
      >
        <DialogContent showCloseButton={!isClearing}>
          <DialogHeader>
            <DialogTitle>Clear all chats?</DialogTitle>
            <DialogDescription>
              This permanently deletes every message for all users from the
              database. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {clearError ? (
            <div role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive">
              {clearError}
            </div>
          ) : null}

          <DialogFooter>
            <Button type="button" variant="outline" disabled={isClearing} onClick={() => setClearDialogOpen(false)}>
              Cancel
            </Button>
            <Button type="button" variant="destructive" disabled={isClearing} onClick={confirmClearChat}>
              {isClearing ? <Loader2 className="animate-spin" /> : null}
              {isClearing ? "Clearing..." : "Confirm"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {open ? (
        <div className={chatBoxClass}>
          {!fullscreen && (
            <div className="flex items-center justify-between border-b bg-muted/40 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <InitialsAvatar name={currentUser.name} className="size-9" />
                <div className="min-w-0">
                  <h3 className="truncate font-semibold">{t("newMessage")}</h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link href="/messages">
                  <button type="button" className="rounded-md p-1 hover:bg-muted" aria-label={t("openMessagesPage")}>
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </Link>

                <button type="button" onClick={() => setOpen(false)} className="rounded-md p-1 hover:bg-muted" aria-label={t("closeChat")}>
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}

          <div
            ref={messageAreaRef}
            onScroll={handleMessageAreaScroll}
            className={`min-h-0 flex-1 overflow-y-auto px-2 py-3 sm:px-5 sm:py-4 ${loading ? "flex flex-col" : ""}`}
          >
            {searchOpen && (
              <div className="sticky top-0 z-10 -mx-2 mb-3 border-b bg-background/95 px-2 pb-3 backdrop-blur sm:-mx-5 sm:px-5">
                <div className="flex min-h-10 items-center gap-2 rounded-full border bg-muted/35 px-3">
                  <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <input
                    ref={searchInputRef}
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search messages"
                    className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                  <button
                    type="button"
                    className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label="Close search"
                    onClick={() => {
                      setSearchOpen(false)
                      setSearchQuery("")
                    }}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
            {loading ? (
              <LoadingState className="flex-1">Loading messages...</LoadingState>
            ) : visibleMessages.length === 0 ? (
              <div className="flex h-full items-center justify-center px-8 text-center text-sm text-muted-foreground">
                {normalizedSearchQuery
                  ? "No messages found."
                  : "Start a team conversation between store managers and employees."}
              </div>
            ) : (
              <div className="flex min-h-full flex-col">
                {loadingOlder && (
                  <div className="flex justify-center pb-3 text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
                )}

                <div className="mt-auto space-y-4 sm:space-y-5">
                  {visibleMessages.map((item, index) => {
                    const previous = visibleMessages[index - 1]
                    const issue = parseItemIssue(item.text)
                    const isNewDay =
                      !previous ||
                      new Date(previous.createdAt).toDateString() !== new Date(item.createdAt).toDateString()

                    const isSameSender =
                      previous?.senderId != null && item.senderId != null
                        ? String(previous.senderId) === String(item.senderId)
                        : item.senderName && previous?.senderName === item.senderName
                    const isFirstInGroup =
                      isNewDay || previous.type !== item.type || !isSameSender
                    const isSent = item.type === "sent"
                    const showSender = !isSent && isFirstInGroup

                    return (
                      <Fragment key={item.id}>
                        {isNewDay && (
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="h-px flex-1 bg-border" />
                            <span className="text-xs font-semibold text-muted-foreground">
                              {formatDate(item.createdAt)}
                            </span>
                            <div className="h-px flex-1 bg-border" />
                          </div>
                        )}

                        <div
                          className={`flex min-w-0 gap-2 sm:gap-3 ${isSent ? "justify-end pr-2.5" : "items-start"} ${isFirstInGroup ? "" : "-mt-2 sm:-mt-3"}`}
                        >
                          {item.type === "received" && (
                            showSender ? (
                              <InitialsAvatar name={item.senderName || t("customer")} className="size-8 sm:size-10" />
                            ) : (
                              <div aria-hidden="true" className="w-8 shrink-0 sm:w-10" />
                            )
                          )}

                          {item.type === "sent" && item.status === "sent" && (
                            <button
                              type="button"
                              onClick={() => openMessageInfo(item)}
                              aria-label="Message info"
                              title="Message info"
                              className="grid size-7 shrink-0 place-items-center self-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                            >
                              <EllipsisVertical className="h-4 w-4" />
                            </button>
                          )}

                          <MessageBubble
                            message={item}
                            issue={issue}
                            showTail={isFirstInGroup}
                            className="max-w-[82%] sm:max-w-[520px]"
                          >
                            {showSender && (
                              <div className={`flex min-w-0 flex-wrap items-center gap-2 ${issue ? "px-4 pt-2 pb-3" : "mb-1"}`}>
                                <span className="truncate text-sm font-semibold text-orange-600">
                                  {item.senderName || t("customer")}
                                </span>
                                {item.senderAccountStatus === "removed" ? (
                                  <Badge variant="destructive" className="text-[10px]">Removed</Badge>
                                ) : item.senderAccountStatus === "inactive" ? (
                                  <Badge variant="outline" className="text-[10px] text-muted-foreground">Inactive</Badge>
                                ) : item.senderRoleKey ? (
                                  <span className="ml-auto text-right text-[11px] text-muted-foreground">
                                    ~ {formatRole(item.senderRoleKey)}
                                  </span>
                                ) : null}
                              </div>
                            )}
                          </MessageBubble>

                          {/* {item.type === "received" && item.status === "sent" && (
                            <button
                              type="button"
                              onClick={() => openMessageInfo(item)}
                              aria-label="Message info"
                              title="Message info"
                              className="grid size-7 shrink-0 place-items-center self-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                            >
                              <EllipsisVertical className="h-4 w-4" />
                            </button>
                          )} */}

                        </div>
                      </Fragment>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {infoMessage && (
            <MessageInfo
              key={infoMessage.id}
              message={infoMessage}
              onClose={() => setInfoMessage(null)}
            />
          )}

          <div className="shrink-0 border-t bg-background px-1.5 py-1.5 sm:px-3 sm:py-2">
            {error && <div className="px-2 pb-2 text-xs font-medium text-destructive">{error}</div>}

            {isRecording && (
              <p role="status" className="px-2 pb-2 text-xs font-medium text-destructive">
                Recording… tap the stop button to finish.
              </p>
            )}

            {selectedFile && (
              <div className="flex px-2 pb-2">
                <button
                  type="button"
                  onClick={() => setSelectedFile(null)}
                  className="flex max-w-[240px] items-center gap-2 rounded-full border bg-muted/60 px-3 py-1.5 text-xs"
                  title="Remove file"
                >
                  <Paperclip className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{selectedFile.name}</span>
                  <X className="h-3.5 w-3.5 shrink-0" />
                </button>
              </div>
            )}

            <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
              <div className="flex min-h-11 min-w-0 flex-1 items-center gap-1 rounded-full border bg-muted/35 px-1.5 py-1.5 focus-within:ring-2 focus-within:ring-primary/30 sm:px-2">
                <button
                  type="button"
                  className={iconButtonClass}
                  aria-label={t("attachFile")}
                  onClick={() => attachmentInputRef.current?.click()}
                >
                  <Paperclip className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                {/* No "accept" and no "multiple": any file type, one at a time */}
                <input ref={attachmentInputRef} type="file" className="hidden" onChange={handleSelectedFile} />

                <textarea
                  ref={messageInputRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      handleSend()
                    }
                  }}
                  placeholder={t("writeMessage")}
                  rows={1}
                  className="no-scrollbar min-h-8 min-w-0 flex-1 resize-none bg-transparent px-1 py-1.5 text-sm leading-5 outline-none placeholder:text-muted-foreground [overflow-wrap:anywhere]"
                />

                <button
                  type="button"
                  className={`${iconButtonClass} ${isRecording ? "text-destructive" : ""}`}
                  aria-label={isRecording ? "Stop recording" : "Record voice message"}
                  onClick={toggleRecording}
                >
                  {isRecording ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4 sm:h-5 sm:w-5" />}
                </button>

                <button
                  type="button"
                  className={iconButtonClass}
                  aria-label={t("openCamera")}
                  onClick={() => cameraInputRef.current?.click()}
                >
                  <Camera className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={handleSelectedFile}
                />
              </div>

              <button
                type="button"
                onClick={handleSend}
                className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:opacity-60 sm:size-11"
                disabled={!canSend}
                aria-label={t("sendMessage")}
              >
                {isSending ? (
                  <Loader2 className="h-4 w-4 animate-spin sm:h-5 sm:w-5" />
                ) : (
                  <Send className="h-4 w-4 sm:h-5 sm:w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      ) : (
        !fullscreen && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="fixed bottom-0 right-6 z-50 flex w-[280px] items-center justify-between rounded-t-xl border bg-background px-4 py-2 shadow-lg"
          >
            <div className="flex w-full items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-3">
                <InitialsAvatar name={currentUser.name} className="size-8" />
                <span className="truncate font-semibold">{t("newMessage")}</span>
              </div>

              <ChevronUp className="h-5 w-5 shrink-0" />
            </div>
          </button>
        )
      )}
    </>
  )
}
