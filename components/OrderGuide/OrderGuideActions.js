// "use client";

// import { useState } from "react";
// import { useDispatch } from "react-redux";
// import { useTranslations } from "next-intl";
// import { arrayMove } from "@dnd-kit/sortable";
// import { ArrowDown, ArrowUp, Download, Loader2, MoreVertical, Package2, Pencil, Plus, Settings2, Star, Trash2 } from "lucide-react";
// import { toast } from "sonner";
// import { GetOrderGuidePARsheet } from "@/redux/slices/getSlice";
// import { 
//    RenameOrderGuide,
//    PutOrderGuideSequence,
//    DeleteOrderGuide,
//    PostOrderGuideGroup, 
//    renameOrderGuideGroup,
//    DeleteOrderGuideGroup
//    } from "@/redux/slices/postSlice";
// import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
// import { canAct } from "@/lib/permissions";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { getCustomerNumber, normalizeCustomerNumber } from "@/lib/customer";
// import { useQuickOrders } from "@/app/context/app-context";
// import {

//   getAllOrderGuideProducts,

//   // updateDefaultOrderGuide,
// } from "@/lib/api/order-guides";

// function touchOrder(order) {
//   return {
//     ...order,
//     updatedAt: new Date().toISOString(),
//   };
// }

// export function useOrderGuideActions({
//   order, group, onOrderChange, onGroupChange, onRefresh,
//   userId, role, canEdit, canDelete, onCreate,
// }) {
//   const { quickOrders, setQuickOrders } = useQuickOrders();
//   const namedGroup = !group.isAll && !group.isDefault;
//   const canEditGuide = canEdit && canAct(role, "orderGuide.edit");
//   const canManageGroups = canEdit && canAct(role, "orderGuide.groups");
//   const canDeleteGuide = canDelete && canAct(role, "orderGuide.delete");
//   const canDeleteGroup = canDelete && canAct(role, "orderGuide.groups");
//   const movableOrders = quickOrders.filter((guide) => !guide.isDefault);
//   const position = movableOrders.findIndex((guide) => guide.id === order.id);
//   const [isDeleting, setIsDeleting] = useState(false);
//   const [isSettingDefault, setIsSettingDefault] = useState(false);
//   const [downloadingParId, setDownloadingParId] = useState(null);
//   const dispatch = useDispatch();
//   const t = useTranslations("orderGuide");
//   const [dialog, setDialog] = useState(null);
//   const [draftName, setDraftName] = useState("");
//   const [makeDefault, setMakeDefault] = useState(false);
//   const [applyPar, setApplyPar] = useState(false);
//   const [parDraft, setParDraft] = useState("");
//   const [isSavingName, setIsSavingName] = useState(false);
//   const [nameDialogError, setNameDialogError] = useState(null);

//   const updateBulkParPUT = async ({ items, modifyBY }) => {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/par/bulk`;
//     const requestBody = { items, modifyBY };

//     const response = await fetch(url, {
//       method: "PUT",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     const responseText = await response.text();

//     let result = null;
//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch {
//       console.warn("Response is not JSON:", responseText);
//     }

//     if (!response.ok || result?.success === false) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to update PAR. HTTP ${response.status}`,
//       );
//     }

//     return result; // { success: true, updatedCount: 2 }
//   };

//   async function handleDelete(orderGuideID) {
//     try {
//       await dispatch(DeleteOrderGuide(orderGuideID)).unwrap()

//       setQuickOrders((prevOrders) =>
//         prevOrders.filter(
//           (order) =>
//             String(order.id) !== String(orderGuideID) &&
//             String(order.orderGuideID) !== String(orderGuideID),
//         ),
//       )

//       onOrderChange(null)

//       toast.success("Order guide deleted successfully")
//       return true
//     } catch (error) {
//       console.error("Delete Order Guide Error:", error)
//       toast.error(
//         typeof error === "string"
//           ? error
//           : error?.Msg || error?.message || "Failed to delete order guide",
//       )
//       return false
//     }
//   }

//   async function handleDeleteOrdGuideGroup(order, group) {
//     try {
//       await dispatch(DeleteOrderGuideGroup(group.id)).unwrap()

//       setQuickOrders((orders) =>
//         orders.map((o) =>
//           o.id === order.id
//             ? touchOrder({
//               ...o,
//               groups: o.groups.filter((g) => String(g.id) !== String(group.id)),
//             })
//             : o,
//         ),
//       )

//       onGroupChange("all")

//       toast.success("Group items deleted successfully")
//       return true
//     } catch (error) {
//       console.error("Delete Order Guide Group Error:", error)
//       toast.error(
//         typeof error === "string"
//           ? error
//           : error?.Msg || error?.message || "Failed to delete group",
//       )
//       return false
//     }
//   }
//   async function handleDownloadParSheet(order) {
//     if (downloadingParId) return;

//     try {
//       setDownloadingParId(order.id);
//       await dispatch(GetOrderGuidePARsheet(Number(order.id))).unwrap();
//       toast.success("PAR sheet downloaded");
//     } catch (error) {
//       console.error("PAR sheet download failed:", error);
//       toast.error(
//         typeof error === "string"
//           ? error
//           : error?.Msg || error?.message || "Failed to download PAR sheet",
//       );
//     } finally {
//       setDownloadingParId(null);
//     }
//   }
//   function closeDialog() {
//     setDialog(null);
//     setMakeDefault(false);
//     setApplyPar(false);
//     setDraftName("");
//     setNameDialogError(null);
//     setParDraft("");
//   }

//   function openAddGroup(order) {
//     setDialog({ type: "add-group", order });
//     setDraftName("");
//     setNameDialogError(null);
//   }

//   function openOrderDialog(type) {
//     setDialog({ type, order });
//     setDraftName(order.name);
//     setNameDialogError(null);
//   }

//   async function handleSetDefaultOrder(order) {
//     if (!canEditGuide || isSettingDefault || order.isDefault) return;

//     const custnmbr = getCustomerNumber();
//     if (!custnmbr || normalizeCustomerNumber(order.custnmbr) !== custnmbr) {
//       toast.error(t("toast.customerNotFound"));
//       return;
//     }

//     const modifyBY = Number(localStorage.getItem("loggedInUser"));
//     if (!Number.isSafeInteger(modifyBY) || modifyBY <= 0) {
//       toast.error(t("toast.userNotFound"));
//       return;
//     }

//     const orderGuideID = Number(order.id);
//     if (!Number.isSafeInteger(orderGuideID) || orderGuideID <= 0) {
//       toast.error(t("toast.setDefaultFailed"));
//       return;
//     }

//     setIsSettingDefault(true);
//     try {
//       // await updateDefaultOrderGuide({ orderGuideID, custnmbr, modifyBY });
//       if (getCustomerNumber() !== custnmbr || Number(localStorage.getItem("loggedInUser")) !== modifyBY) return;

//       setQuickOrders((orders) => orders.map((guide) => {
//         if (normalizeCustomerNumber(guide.custnmbr) !== custnmbr) return guide;

//         const isDefault = guide.id === order.id;
//         return guide.isDefault === isDefault ? guide : { ...guide, isDefault };
//       }));
//       toast.success(t("toast.defaultUpdated", { name: order.name }));
//       return true;
//     } catch (error) {
//       toast.error(error?.message || t("toast.setDefaultFailed"));
//     } finally {
//       setIsSettingDefault(false);
//     }
//   }

//   function openGroupDialog(type) {
//     setDialog({ type, order, group });
//     setDraftName(group.name);
//     setParDraft(String(group.par ?? group.products[0]?.par ?? ""));
//     setNameDialogError(null);
//   }

//   async function updateGroupPar(value) {
//     const currentOrder =
//       quickOrders.find((o) => o.id === dialog.order.id) ?? dialog.order;

//     const targetProducts = dialog.group.isAll
//       ? getAllOrderGuideProducts(currentOrder)
//       : dialog.group.isDefault
//         ? currentOrder.ungroupedItems ?? []
//         : currentOrder.groups.find((group) => group.id === dialog.group.id)?.products ?? [];
//     const items = targetProducts.map((product) => ({
//       orderGroupItemID: Number(product.orderGroupItemID),
//       parValue: value,
//     }));

//     if (!items.length) throw new Error(t("noProductsYet"));

//     await updateBulkParPUT({
//       items,
//       modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//     });

//     const updatePar = (product) => ({ ...product, par: value });
//     setQuickOrders((orders) =>
//       orders.map((order) =>
//         order.id === dialog.order.id
//           ? touchOrder({
//             ...order,
//             ungroupedItems: dialog.group.isAll || dialog.group.isDefault
//               ? order.ungroupedItems?.map(updatePar)
//               : order.ungroupedItems,
//             groups: order.groups.map((group) =>
//               dialog.group.isAll || group.id === dialog.group.id
//                 ? {
//                   ...group,
//                   par: value,
//                   products: group.products.map(updatePar),
//                 }
//                 : group,
//             ),
//           })
//           : order,
//       ),
//     );
//     toast.success("PAR value updated successfully");
//   }

//   async function saveDialog() {
//     if (!dialog || isSavingName) return;
//     const name = draftName.trim();
//     const parOnly = dialog.type === "edit-group-par";
//     if (!parOnly && !name) return;
//     const value = parDraft.trim() === "" ? null : Number(parDraft);
//     if ((parOnly || applyPar) && value !== null && (!Number.isFinite(value) || value < 0)) {
//       setNameDialogError(t("invalidPar"));
//       return;
//     }
//     if (!userId) {
//       setNameDialogError(t("toast.userNotFound"));
//       return;
//     }

//     setIsSavingName(true);
//     setNameDialogError(null);
//     try {
//       if (dialog.type === "add-group") {
//     const result = await dispatch(
//   PostOrderGuideGroup({ orderGuideID: dialog.order.id, name, createdBY: userId }),
// ).unwrap();
//         const id = result.orderGuideGroupID ?? result.data?.orderGuideGroupID ?? result.id;
//         await onRefresh();
//         onGroupChange(id == null ? "all" : String(id));
//         toast.success(`Group "${name}" created successfully`);
//       } else if (!dialog.group && name !== dialog.order.name) {
//       await dispatch(
//   RenameOrderGuide({ orderGuideID: dialog.order.id, name, modifyBY: userId }),
// ).unwrap();
//         setQuickOrders((orders) => orders.map((guide) =>
//           guide.id === dialog.order.id ? touchOrder({ ...guide, name }) : guide,
//         ));
//         toast.success("Order guide renamed successfully");
//         setDialog({ ...dialog, order: { ...dialog.order, name } });
//       } else if (dialog.group && !parOnly && name !== dialog.group.name) {
// await dispatch(
//   renameOrderGuideGroup({ orderGuideGroupID: dialog.group.id, name, modifyBY: userId }),
// ).unwrap();
//         setQuickOrders((orders) => orders.map((guide) =>
//           guide.id === dialog.order.id
//             ? touchOrder({
//                 ...guide,
//                 groups: guide.groups.map((item) =>
//                   item.id === dialog.group.id ? { ...item, name } : item,
//                 ),
//               })
//             : guide,
//         ));
//         toast.success("Group renamed successfully");
//         setDialog({ ...dialog, group: { ...dialog.group, name } });
//       }
//       if (makeDefault && !await handleSetDefaultOrder({ ...dialog.order, name })) return;
//       if (parOnly || applyPar) await updateGroupPar(value);
//       closeDialog();
//     } catch (error) {
//       setNameDialogError(error?.message || "Unable to save changes.");
//     } finally {
//       setIsSavingName(false);
//     }
//   }

//   async function confirmDelete() {
//     if (!dialog || isDeleting) return
//     if (dialog.type === "delete-order" && !canDeleteGuide) return
//     if (dialog.type === "delete-group" && (!canDeleteGroup || !namedGroup || order.groups.length <= 1)) return

//     setIsDeleting(true)
//     try {
//       if (dialog.type === "delete-order") {
//         const ok = await handleDelete(dialog.order.id)
//         if (ok) {
//           closeDialog()
//         }
//         return
//       }

//       if (dialog.type === "delete-group") {
//         const ok = await handleDeleteOrdGuideGroup(dialog.order, dialog.group)
//         if (ok) closeDialog()
//       }
//     } finally {
//       setIsDeleting(false)
//     }
//   }

//   function moveGuide(offset) {
//     const target = movableOrders[position + offset];
//     if (!target || order.isDefault || isSettingDefault) return;
//     const reordered = arrayMove(quickOrders, quickOrders.indexOf(order), quickOrders.indexOf(target));
//     setQuickOrders(reordered);
//     const custnmbr = localStorage.getItem("custnmbr");
//     const orderGuideIds = reordered.map((guide) => Number(guide.id));
//     dispatch(PutOrderGuideSequence({ custnmbr, orderGuideIds }))
//       .unwrap()
//       .catch((error) => {
//         onRefresh();
//         toast.error(error?.message || "Failed to save new order");
//       });
//   }

//   const dialogTitles = {
//     "add-group": t("addGroup"),
//     "rename-order": t("renameOrder"),
//     "rename-group": t("renameGroup"),
//     "edit-order": t("editOrder"),
//     "edit-group": t("editGroup"),
//     "edit-group-par": t("editPar"),
//   };
//   const isDeleteDialog = dialog?.type === "delete-order" || dialog?.type === "delete-group";
//   const parOnly = dialog?.type === "edit-group-par";
//   const guideMenu = (
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>
//         <Button variant="outline" className="h-9 w-8 px-0 lg:h-10" aria-label={t("guideActions")}>
//           <MoreVertical />
//         </Button>
//       </DropdownMenuTrigger>
//       <DropdownMenuContent align="end" className="w-56">
//         <DropdownMenuLabel className="truncate">{order.name}</DropdownMenuLabel>
//         {canEditGuide && (
//           <>
//             <DropdownMenuItem onSelect={() => openOrderDialog("edit-order")}><Settings2 />{t("editOrder")}</DropdownMenuItem>
//             <DropdownMenuItem onSelect={() => openOrderDialog("rename-order")}><Pencil />{t("rename")}</DropdownMenuItem>
//             {!order.isDefault && (
//               <DropdownMenuItem disabled={isSettingDefault} onSelect={() => handleSetDefaultOrder(order)}>
//                 <Star />{t("setAsDefault")}
//               </DropdownMenuItem>
//             )}
//             {position > 0 && (
//               <DropdownMenuItem onSelect={() => moveGuide(-1)}><ArrowUp />{t("moveUp")}</DropdownMenuItem>
//             )}
//             {position >= 0 && position < movableOrders.length - 1 && (
//               <DropdownMenuItem onSelect={() => moveGuide(1)}><ArrowDown />{t("moveDown")}</DropdownMenuItem>
//             )}
//           </>
//         )}
//         <DropdownMenuItem disabled={Boolean(downloadingParId)} onSelect={() => handleDownloadParSheet(order)}>
//           <Download />{t("downloadPARSheet")}
//         </DropdownMenuItem>
//         {canDeleteGuide && (
//           <DropdownMenuItem variant="destructive" onSelect={() => setDialog({ type: "delete-order", order })}>
//             <Trash2 />{t("deleteOrderGuide")}
//           </DropdownMenuItem>
//         )}
//       </DropdownMenuContent>
//     </DropdownMenu>
//   );

//   const groupMenu = (canManageGroups || canDeleteGroup) && (
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>
//         <Button variant="outline" className="h-9 w-8 px-0 lg:h-10" aria-label={t("groupActions")}>
//           <MoreVertical />
//         </Button>
//       </DropdownMenuTrigger>
//       <DropdownMenuContent align="end" className="w-56">
//         <DropdownMenuLabel className="truncate">{group.isAll ? t("allGroups") : group.name}</DropdownMenuLabel>
//         {canManageGroups && (
//           <>
//             <DropdownMenuItem disabled={!namedGroup} onSelect={() => openGroupDialog("edit-group")}>
//               <Settings2 />{t("editGroup")}
//             </DropdownMenuItem>
//             <DropdownMenuItem disabled={!namedGroup} onSelect={() => openGroupDialog("rename-group")}>
//               <Pencil />{t("rename")}
//             </DropdownMenuItem>
//             <DropdownMenuItem disabled={!group.products.length} onSelect={() => openGroupDialog("edit-group-par")}>
//               <Package2 />{t("editPar")}
//             </DropdownMenuItem>
//           </>
//         )}
//         {canDeleteGroup && (
//           <>
//             <DropdownMenuSeparator />
//             <DropdownMenuItem variant="destructive" disabled={!namedGroup || order.groups.length <= 1}
//               onSelect={() => setDialog({ type: "delete-group", order, group })}>
//               <Trash2 />{t("deleteGroup")}
//             </DropdownMenuItem>
//           </>
//         )}
//       </DropdownMenuContent>
//     </DropdownMenu>
//   );

//   const addButtons = (
//     <>
//       {onCreate && (
//         <Button size="sm" className="h-8" onClick={onCreate}>
//           <Plus />{t("addOrderGuide")}
//         </Button>
//       )}
//       {canManageGroups && (
//         <Button size="sm" className="h-8" onClick={() => openAddGroup(order)}>
//           <Plus />{t("addGroup")}
//         </Button>
//       )}
//     </>
//   );

//   const dialogs = (
//     <>
//       <Dialog
//         open={Boolean(dialog && !isDeleteDialog)}
//         onOpenChange={(open) => !open && !isSavingName && closeDialog()}
//       >
//         <DialogContent className="sm:max-w-md" showCloseButton={!isSavingName}>
//           <DialogHeader>
//             <DialogTitle>{dialogTitles[dialog?.type]}</DialogTitle>
//             <DialogDescription className="wrap-anywhere">
//               {dialog?.order.name}{dialog?.group && ` / ${dialog.group.name}`}
//             </DialogDescription>
//           </DialogHeader>
//           <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); saveDialog(); }}>
//             {!parOnly && (
//               <div className="space-y-2">
//                 <Label htmlFor="guide-record-name">{dialog?.group || dialog?.type === "add-group" ? t("groupName") : t("nameLabel")}</Label>
//                 <Input id="guide-record-name" value={draftName} onChange={(event) => setDraftName(event.target.value)}
//                   disabled={isSavingName} required />
//               </div>
//             )}
//             {dialog?.type === "edit-order" && (
//               <label className="flex items-center gap-2 text-sm">
//                 <input type="checkbox" checked={dialog.order.isDefault || makeDefault}
//                   disabled={isSavingName || dialog.order.isDefault}
//                   onChange={(event) => setMakeDefault(event.target.checked)} />
//                 {t("setAsDefault")}
//               </label>
//             )}
//             {dialog?.type === "edit-group" && (
//               <label className="flex items-center gap-2 text-sm">
//                 <input type="checkbox" checked={applyPar} disabled={isSavingName || !dialog.group.products.length}
//                   onChange={(event) => setApplyPar(event.target.checked)} />
//                 {t("editPar")}
//               </label>
//             )}
//             {(parOnly || applyPar) && (
//               <div className="space-y-2">
//                 <Label htmlFor="groupParValue">{t("parValue")}</Label>
//                 <Input id="groupParValue" type="number" min="0" step="any" value={parDraft}
//                   disabled={isSavingName} onChange={(event) => setParDraft(event.target.value)} />
//                 <p className="text-xs text-muted-foreground">{t("applyParHint", { name: dialog.group.isAll ? t("allGroups") : dialog.group.name })}</p>
//               </div>
//             )}
//             {nameDialogError && <p role="alert" className="text-xs text-destructive">{nameDialogError}</p>}
//             <DialogFooter>
//               <Button type="button" variant="outline" onClick={closeDialog} disabled={isSavingName}>{t("cancel")}</Button>
//               <Button type="submit" disabled={isSavingName || (!parOnly && !draftName.trim())} aria-busy={isSavingName}>
//                 {isSavingName && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
//                 {isSavingName ? t("saving") : t("saveAction")}
//               </Button>
//             </DialogFooter>
//           </form>
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={isDeleteDialog}
//         onOpenChange={(open) => !open && !isDeleting && closeDialog()}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>
//               {dialog?.type === "delete-order"
//                 ? t("deleteOrderGuide")
//                 : t("deleteGroup")}
//             </DialogTitle>
//             <DialogDescription className="wrap-anywhere">
//               {dialog?.type === "delete-order"
//                 ? t("confirmDeleteGuide", { name: dialog.order.name })
//                 : dialog?.type === "delete-group" && t("confirmDeleteGroup", { name: dialog.group.name, guide: dialog.order.name })}
//             </DialogDescription>
//           </DialogHeader>

//           <DialogFooter>
//             <Button variant="outline" onClick={closeDialog} disabled={isDeleting}>
//               {t("cancel")}
//             </Button>
//             <Button variant="destructive" onClick={confirmDelete} disabled={isDeleting}>
//               {isDeleting && <Loader2 className="size-4 animate-spin" />}
//               {isDeleting ? "Deleting..." : t("delete")}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </>
//   );

//   return { guideMenu, groupMenu, addButtons, dialogs };
// }

"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useTranslations } from "next-intl";
import { arrayMove } from "@dnd-kit/sortable";
import { ArrowDown, ArrowUp, Download, Loader2, MoreVertical, Package2, Pencil, Plus, Settings2, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { GetOrderGuidePARsheet } from "@/redux/slices/getSlice";
import { 
   RenameOrderGuide,
   PutOrderGuideSequence,
   DeleteOrderGuide,
   PostOrderGuideGroup, 
   renameOrderGuideGroup,
   DeleteOrderGuideGroup
   } from "@/redux/slices/postSlice";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { canAct } from "@/lib/permissions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getCustomerNumber, normalizeCustomerNumber } from "@/lib/customer";
import { useQuickOrders } from "@/app/context/app-context";
import {
  getAllOrderGuideProducts,
} from "@/lib/api/order-guides";

function touchOrder(order) {
  return {
    ...order,
    updatedAt: new Date().toISOString(),
  };
}

export function useOrderGuideActions({
  order, group, onOrderChange, onGroupChange, onRefresh,
  userId, role, canEdit, canDelete, onCreate,
}) {

  console.log(order, "-- find orders response in a Orderguide groups");
  const { quickOrders, setQuickOrders } = useQuickOrders();
  const namedGroup = !group.isAll && !group.isDefault;
  const canEditGuide = canEdit && canAct(role, "orderGuide.edit");
  const canManageGroups = canEdit && canAct(role, "orderGuide.groups");
  const canDeleteGuide = canDelete && canAct(role, "orderGuide.delete");
  const canDeleteGroup = canDelete && canAct(role, "orderGuide.groups");
  const movableOrders = quickOrders.filter((guide) => !guide.isDefault);
  const position = movableOrders.findIndex((guide) => guide.id === order.id);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSettingDefault, setIsSettingDefault] = useState(false);
  const [downloadingParId, setDownloadingParId] = useState(null);
  const dispatch = useDispatch();
  const t = useTranslations("orderGuide");
  const [dialog, setDialog] = useState(null);
  const [draftName, setDraftName] = useState("");
  const [makeDefault, setMakeDefault] = useState(false);
  const [applyPar, setApplyPar] = useState(false);
  const [parDraft, setParDraft] = useState("");
  const [isSavingName, setIsSavingName] = useState(false);
  const [nameDialogError, setNameDialogError] = useState(null);

  const updateBulkParPUT = async ({ items, modifyBY }) => {
    const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/par/bulk`;
    const requestBody = { items, modifyBY };

    const response = await fetch(url, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
      },
      body: JSON.stringify(requestBody),
    });

    const responseText = await response.text();

    let result = null;
    try {
      result = responseText ? JSON.parse(responseText) : null;
    } catch {
      console.warn("Response is not JSON:", responseText);
    }

    if (!response.ok || result?.success === false) {
      throw new Error(
        result?.Msg ||
        result?.message ||
        result?.error ||
        `Unable to update PAR. HTTP ${response.status}`,
      );
    }

    return result; // { success: true, updatedCount: 2 }
  };

  // PUT /orderguides/default
  const updateDefaultOrderGuide = async ({ orderGuideID, custnmbr, modifyBY }) => {
    const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguides/default`;
    const requestBody = { orderGuideID, custnmbr, modifyBY };

    const response = await fetch(url, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
      },
      body: JSON.stringify(requestBody),
    });

    const responseText = await response.text();

    let result = null;
    try {
      result = responseText ? JSON.parse(responseText) : null;
    } catch {
      console.warn("Response is not JSON:", responseText);
    }

    if (!response.ok || result?.success === false) {
      throw new Error(
        result?.Msg ||
        result?.message ||
        result?.error ||
        `Unable to update default order guide. HTTP ${response.status}`,
      );
    }

    // { orderGuideID, custnmbr, defaultOrderGuide: "Y", clearedOrderGuideIds: [] }
    return result?.data ?? result;
  };

  async function handleDelete(orderGuideID) {
    try {
      await dispatch(DeleteOrderGuide(orderGuideID)).unwrap()

      setQuickOrders((prevOrders) =>
        prevOrders.filter(
          (order) =>
            String(order.id) !== String(orderGuideID) &&
            String(order.orderGuideID) !== String(orderGuideID),
        ),
      )

      onOrderChange(null)

      toast.success("Order guide deleted successfully")
      return true
    } catch (error) {
      console.error("Delete Order Guide Error:", error)
      toast.error(
        typeof error === "string"
          ? error
          : error?.Msg || error?.message || "Failed to delete order guide",
      )
      return false
    }
  }

  async function handleDeleteOrdGuideGroup(order, group) {
    try {
      await dispatch(DeleteOrderGuideGroup(group.id)).unwrap()

      setQuickOrders((orders) =>
        orders.map((o) =>
          o.id === order.id
            ? touchOrder({
              ...o,
              groups: o.groups.filter((g) => String(g.id) !== String(group.id)),
            })
            : o,
        ),
      )

      onGroupChange("all")

      toast.success("Group items deleted successfully")
      return true
    } catch (error) {
      console.error("Delete Order Guide Group Error:", error)
      toast.error(
        typeof error === "string"
          ? error
          : error?.Msg || error?.message || "Failed to delete group",
      )
      return false
    }
  }
  async function handleDownloadParSheet(order) {
    if (downloadingParId) return;

    try {
      setDownloadingParId(order.id);
      await dispatch(GetOrderGuidePARsheet(Number(order.id))).unwrap();
      toast.success("PAR sheet downloaded");
    } catch (error) {
      console.error("PAR sheet download failed:", error);
      toast.error(
        typeof error === "string"
          ? error
          : error?.Msg || error?.message || "Failed to download PAR sheet",
      );
    } finally {
      setDownloadingParId(null);
    }
  }
  function closeDialog() {
    setDialog(null);
    setMakeDefault(false);
    setApplyPar(false);
    setDraftName("");
    setNameDialogError(null);
    setParDraft("");
  }

  function openAddGroup(order) {
    setDialog({ type: "add-group", order });
    setDraftName("");
    setNameDialogError(null);
  }

  function openOrderDialog(type) {
    setDialog({ type, order });
    setDraftName(order.name);
    setNameDialogError(null);
  }

  async function handleSetDefaultOrder(order) {
    if (!canEditGuide || isSettingDefault || order.isDefault) return;

    const custnmbr = getCustomerNumber();
    if (!custnmbr || normalizeCustomerNumber(order.custnmbr) !== custnmbr) {
      toast.error(t("toast.customerNotFound"));
      return;
    }

    const modifyBY = Number(localStorage.getItem("loggedInUser"));
    if (!Number.isSafeInteger(modifyBY) || modifyBY <= 0) {
      toast.error(t("toast.userNotFound"));
      return;
    }

    const orderGuideID = Number(order.id);
    if (!Number.isSafeInteger(orderGuideID) || orderGuideID <= 0) {
      toast.error(t("toast.setDefaultFailed"));
      return;
    }

    setIsSettingDefault(true);
    try {
      await updateDefaultOrderGuide({ orderGuideID, custnmbr, modifyBY });
      if (getCustomerNumber() !== custnmbr || Number(localStorage.getItem("loggedInUser")) !== modifyBY) return;

      setQuickOrders((orders) => orders.map((guide) => {
        if (normalizeCustomerNumber(guide.custnmbr) !== custnmbr) return guide;

        const isDefault = guide.id === order.id;
        return guide.isDefault === isDefault ? guide : { ...guide, isDefault };
      }));
      toast.success(t("toast.defaultUpdated", { name: order.name }));
      return true;
    } catch (error) {
      toast.error(error?.message || t("toast.setDefaultFailed"));
    } finally {
      setIsSettingDefault(false);
    }
  }

  function openGroupDialog(type) {
    setDialog({ type, order, group });
    setDraftName(group.name);
    setParDraft(String(group.par ?? group.products[0]?.par ?? ""));
    setNameDialogError(null);
  }

  async function updateGroupPar(value) {
    const currentOrder =
      quickOrders.find((o) => o.id === dialog.order.id) ?? dialog.order;

    const targetProducts = dialog.group.isAll
      ? getAllOrderGuideProducts(currentOrder)
      : dialog.group.isDefault
        ? currentOrder.ungroupedItems ?? []
        : currentOrder.groups.find((group) => group.id === dialog.group.id)?.products ?? [];
    const items = targetProducts.map((product) => ({
      orderGroupItemID: Number(product.orderGroupItemID),
      parValue: value,
    }));

    if (!items.length) throw new Error(t("noProductsYet"));

    await updateBulkParPUT({
      items,
      modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
    });

    const updatePar = (product) => ({ ...product, par: value });
    setQuickOrders((orders) =>
      orders.map((order) =>
        order.id === dialog.order.id
          ? touchOrder({
            ...order,
            ungroupedItems: dialog.group.isAll || dialog.group.isDefault
              ? order.ungroupedItems?.map(updatePar)
              : order.ungroupedItems,
            groups: order.groups.map((group) =>
              dialog.group.isAll || group.id === dialog.group.id
                ? {
                  ...group,
                  par: value,
                  products: group.products.map(updatePar),
                }
                : group,
            ),
          })
          : order,
      ),
    );
    toast.success("PAR value updated successfully");
  }

  async function saveDialog() {
    if (!dialog || isSavingName) return;
    const name = draftName.trim();
    const parOnly = dialog.type === "edit-group-par";
    if (!parOnly && !name) return;
    const value = parDraft.trim() === "" ? null : Number(parDraft);
    if ((parOnly || applyPar) && value !== null && (!Number.isFinite(value) || value < 0)) {
      setNameDialogError(t("invalidPar"));
      return;
    }
    if (!userId) {
      setNameDialogError(t("toast.userNotFound"));
      return;
    }

    setIsSavingName(true);
    setNameDialogError(null);
    try {
      if (dialog.type === "add-group") {
        const result = await dispatch(
          PostOrderGuideGroup({ orderGuideID: dialog.order.id, name, createdBY: userId }),
        ).unwrap();
        const id = result.orderGuideGroupID ?? result.data?.orderGuideGroupID ?? result.id;
        await onRefresh();
        onGroupChange(id == null ? "all" : String(id));
        toast.success(`Group "${name}" created successfully`);
      } else if (!dialog.group && name !== dialog.order.name) {
        await dispatch(
          RenameOrderGuide({ orderGuideID: dialog.order.id, name, modifyBY: userId }),
        ).unwrap();
        setQuickOrders((orders) => orders.map((guide) =>
          guide.id === dialog.order.id ? touchOrder({ ...guide, name }) : guide,
        ));
        toast.success("Order guide renamed successfully");
        setDialog({ ...dialog, order: { ...dialog.order, name } });
      } else if (dialog.group && !parOnly && name !== dialog.group.name) {
        await dispatch(
          renameOrderGuideGroup({ orderGuideGroupID: dialog.group.id, name, modifyBY: userId }),
        ).unwrap();
        setQuickOrders((orders) => orders.map((guide) =>
          guide.id === dialog.order.id
            ? touchOrder({
                ...guide,
                groups: guide.groups.map((item) =>
                  item.id === dialog.group.id ? { ...item, name } : item,
                ),
              })
            : guide,
        ));
        toast.success("Group renamed successfully");
        setDialog({ ...dialog, group: { ...dialog.group, name } });
      }
      if (makeDefault && !await handleSetDefaultOrder({ ...dialog.order, name })) return;
      if (parOnly || applyPar) await updateGroupPar(value);
      closeDialog();
    } catch (error) {
      setNameDialogError(error?.message || "Unable to save changes.");
    } finally {
      setIsSavingName(false);
    }
  }

  async function confirmDelete() {
    if (!dialog || isDeleting) return
    if (dialog.type === "delete-order" && !canDeleteGuide) return
    if (dialog.type === "delete-group" && (!canDeleteGroup || !namedGroup || order.groups.length <= 1)) return

    setIsDeleting(true)
    try {
      if (dialog.type === "delete-order") {
        const ok = await handleDelete(dialog.order.id)
        if (ok) {
          closeDialog()
        }
        return
      }

      if (dialog.type === "delete-group") {
        const ok = await handleDeleteOrdGuideGroup(dialog.order, dialog.group)
        if (ok) closeDialog()
      }
    } finally {
      setIsDeleting(false)
    }
  }

  function moveGuide(offset) {
    const target = movableOrders[position + offset];
    if (!target || order.isDefault || isSettingDefault) return;
    const reordered = arrayMove(quickOrders, quickOrders.indexOf(order), quickOrders.indexOf(target));
    setQuickOrders(reordered);
    const custnmbr = localStorage.getItem("custnmbr");
    const orderGuideIds = reordered.map((guide) => Number(guide.id));
    dispatch(PutOrderGuideSequence({ custnmbr, orderGuideIds }))
      .unwrap()
      .catch((error) => {
        onRefresh();
        toast.error(error?.message || "Failed to save new order");
      });
  }

  const dialogTitles = {
    "add-group": t("addGroup"),
    "rename-order": t("renameOrder"),
    "rename-group": t("renameGroup"),
    "edit-order": t("editOrder"),
    "edit-group": t("editGroup"),
    "edit-group-par": t("editPar"),
  };
  const isDeleteDialog = dialog?.type === "delete-order" || dialog?.type === "delete-group";
  const parOnly = dialog?.type === "edit-group-par";
  const guideMenu = (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-9 w-8 px-0 lg:h-10" aria-label={t("guideActions")}>
          <MoreVertical />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="truncate">{order.name}</DropdownMenuLabel>
        {canEditGuide && (
          <>
            {/* <DropdownMenuItem onSelect={() => openOrderDialog("edit-order")}><Settings2 />{t("editOrder")}</DropdownMenuItem> */}
            <DropdownMenuItem onSelect={() => openOrderDialog("rename-order")}><Pencil />{t("rename")}</DropdownMenuItem>
            {!order.isDefault && (
              <DropdownMenuItem disabled={isSettingDefault} onSelect={() => handleSetDefaultOrder(order)}>
                <Star />{t("setAsDefault")}
              </DropdownMenuItem>
            )}
            {/* {position > 0 && (
              <DropdownMenuItem onSelect={() => moveGuide(-1)}><ArrowUp />{t("moveUp")}</DropdownMenuItem>
            )}
            {position >= 0 && position < movableOrders.length - 1 && (
              <DropdownMenuItem onSelect={() => moveGuide(1)}><ArrowDown />{t("moveDown")}</DropdownMenuItem>
            )} */}
          </>
        )}
        <DropdownMenuItem disabled={Boolean(downloadingParId)} onSelect={() => handleDownloadParSheet(order)}>
          <Download />{t("downloadPARSheet")}
        </DropdownMenuItem>
        {canDeleteGuide && (
          <DropdownMenuItem variant="destructive" onSelect={() => setDialog({ type: "delete-order", order })}>
            <Trash2 />{t("deleteOrderGuide")}
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const groupMenu = (canManageGroups || canDeleteGroup) && (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-9 w-8 px-0 lg:h-10" aria-label={t("groupActions")}>
          <MoreVertical />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="truncate">{group.isAll ? t("allGroups") : group.name}</DropdownMenuLabel>
        {canManageGroups && (
          <>
            {/* <DropdownMenuItem disabled={!namedGroup} onSelect={() => openGroupDialog("edit-group")}>
              <Settings2 />{t("editGroup")}
            </DropdownMenuItem> */}
            <DropdownMenuItem disabled={!namedGroup} onSelect={() => openGroupDialog("rename-group")}>
              <Pencil />{t("rename")}
            </DropdownMenuItem>
            <DropdownMenuItem 
            disabled={!group.products.length} 
            onSelect={() => openGroupDialog("edit-group-par")}>
              <Package2 />{t("editPar")}
            </DropdownMenuItem>
          </>
        )}
        {/* {canDeleteGroup && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive"
             disabled={!namedGroup || order.groups.length <= 1}
             
              onSelect={() => setDialog({ type: "delete-group", order, group })}>
              <Trash2 />{t("deleteGroup")}
            </DropdownMenuItem>
          </>
        )} */}
        {canDeleteGroup && namedGroup && (
  <>
    <DropdownMenuSeparator />
    <DropdownMenuItem
      variant="destructive"
      onSelect={() => setDialog({ type: "delete-group", order, group })}
    >
      <Trash2 />{t("deleteGroup")}
    </DropdownMenuItem>
  </>
)}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const addButtons = (
    <>
      {onCreate && (
        <Button size="sm" className="h-8" onClick={onCreate}>
          <Plus />{t("addOrderGuide")}
        </Button>
      )}
      {canManageGroups && (
        <Button size="sm" className="h-8" onClick={() => openAddGroup(order)}>
          <Plus />{t("addGroup")}
        </Button>
      )}
    </>
  );

  const dialogs = (
    <>
      <Dialog
        open={Boolean(dialog && !isDeleteDialog)}
        onOpenChange={(open) => !open && !isSavingName && closeDialog()}
      >
        <DialogContent className="sm:max-w-md" showCloseButton={!isSavingName}>
          <DialogHeader>
            <DialogTitle>{dialogTitles[dialog?.type]}</DialogTitle>
            <DialogDescription className="wrap-anywhere">
              {dialog?.order.name}{dialog?.group && ` / ${dialog.group.name}`}
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); saveDialog(); }}>
            {!parOnly && (
              <div className="space-y-2">
                <Label htmlFor="guide-record-name">{dialog?.group || dialog?.type === "add-group" ? t("groupName") : t("nameLabel")}</Label>
                <Input id="guide-record-name" value={draftName} onChange={(event) => setDraftName(event.target.value)}
                  disabled={isSavingName} required />
              </div>
            )}
            {dialog?.type === "edit-order" && (
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={dialog.order.isDefault || makeDefault}
                  disabled={isSavingName || dialog.order.isDefault}
                  onChange={(event) => setMakeDefault(event.target.checked)} />
                {t("setAsDefault")}
              </label>
            )}
            {dialog?.type === "edit-group" && (
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={applyPar} disabled={isSavingName || !dialog.group.products.length}
                  onChange={(event) => setApplyPar(event.target.checked)} />
                {t("editPar")}
              </label>
            )}
            {(parOnly || applyPar) && (
              <div className="space-y-2">
                <Label htmlFor="groupParValue">{t("parValue")}</Label>
                <Input id="groupParValue" type="number" min="0" step="any" value={parDraft}
                  disabled={isSavingName} onChange={(event) => setParDraft(event.target.value)} />
                <p className="text-xs text-muted-foreground">{t("applyParHint", { name: dialog.group.isAll ? t("allGroups") : dialog.group.name })}</p>
              </div>
            )}
            {nameDialogError && <p role="alert" className="text-xs text-destructive">{nameDialogError}</p>}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeDialog} disabled={isSavingName}>{t("cancel")}</Button>
              <Button type="submit" disabled={isSavingName || (!parOnly && !draftName.trim())} aria-busy={isSavingName}>
                {isSavingName && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                {isSavingName ? t("saving") : t("saveAction")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={isDeleteDialog}
        onOpenChange={(open) => !open && !isDeleting && closeDialog()}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {dialog?.type === "delete-order"
                ? t("deleteOrderGuide")
                : t("deleteGroup")}
            </DialogTitle>
            <DialogDescription className="wrap-anywhere">
              {dialog?.type === "delete-order"
                ? t("confirmDeleteGuide", { name: dialog.order.name })
                : dialog?.type === "delete-group" && t("confirmDeleteGroup", { name: dialog.group.name, guide: dialog.order.name })}
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button variant="outline" onClick={closeDialog} disabled={isDeleting}>
              {t("cancel")}
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={isDeleting}>
              {isDeleting && <Loader2 className="size-4 animate-spin" />}
              {isDeleting ? "Deleting..." : t("delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );

  return { guideMenu, groupMenu, addButtons, dialogs };
}
