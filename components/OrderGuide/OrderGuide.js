// "use client";

// import { useState, useEffect } from "react";
// import { useSearchParams } from "next/navigation";
// import { useTranslations } from "next-intl";
// import { Loader2, Plus, Star } from "lucide-react";
// import { toast } from "sonner";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { LoadingState } from "@/components/ui/loading-state";
// import { can } from "@/lib/permissions";
// import { useQuickOrders } from "@/app/context/app-context";
// import { getAllOrderGuideProducts } from "@/lib/api/order-guides";
// import { OrderGuideProductsList } from "./OrderGuideProductsList";
// import { PostOrderGuide } from "../../redux/slices/postSlice";

// export function OrderGuide() {
//   const orderGuideId = useSearchParams().get("orderGuideId");

//   return <OrderGuideContent key={orderGuideId} initialOrderGuideId={orderGuideId} />;
// }

// function OrderGuideContent({ initialOrderGuideId }) {
//   const t = useTranslations("orderGuide");
//   const { quickOrders, setQuickOrders, refreshQuickOrders } = useQuickOrders();
//   const [role, setRole] = useState(null);
//   const canCreate = can(role, "orderGuide.groups");
//   const [open, setOpen] = useState(false);
//   const [quickOrderName, setQuickOrderName] = useState("");
//   const [selectedOrderId, setSelectedOrderId] = useState(initialOrderGuideId);
//   const [selectedGroupId, setSelectedGroupId] = useState("all");
//   const [userId, setUserId] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isCreating, setIsCreating] = useState(false);

//   useEffect(() => {
//     refreshQuickOrders()
//       .catch((error) => console.error("Failed to load order guides:", error))
//       .finally(() => {
//         setRole(localStorage.getItem("roles"));
//         setUserId(localStorage.getItem("loggedInUser"));
//         setIsLoading(false);
//       });
//   }, [refreshQuickOrders]);

//   function refreshGuides() {
//     return refreshQuickOrders({ force: true })
//       .catch((error) => console.error("Failed to refresh order guides:", error));
//   }

//   function selectOrder(id) {
//     setSelectedOrderId(id);
//     setSelectedGroupId("all");
//   }

//   const selectedOrder = quickOrders.find((order) => order.id === selectedOrderId)
//     ?? quickOrders.find((order) => order.isDefault)
//     ?? quickOrders[0];
//   const selectedGroup = selectedOrder && (
//     selectedGroupId === "default"
//       ? {
//           id: "default",
//           name: t("default"),
//           products: selectedOrder.ungroupedItems ?? [],
//           isDefault: true,
//         }
//       : selectedOrder.groups.find((group) => group.id === selectedGroupId) ?? {
//           id: "all",
//           name: t("allGroup"),
//           products: getAllOrderGuideProducts(selectedOrder),
//           isAll: true,
//         }
//   );



//   async function handleSave() {
//     if (!canCreate || isCreating) return;

//     const name = quickOrderName.trim();
//     if (!name) return;

//     if (!userId) {
//       toast.error(t("toast.userNotFound"));
//       return;
//     }
//     const custnmbr = localStorage.getItem("custnmbr");
//     if (!custnmbr) {
//       toast.error(t("toast.customerNotFound"));
//       return;
//     }
//     setIsCreating(true);
//     try {
//       const result = await PostOrderGuide({
//         name,
//         custnmbr,
//         createdBY: userId,
//       });

//       const newId = result.orderGuideID ?? result.data?.orderGuideID ?? result.id;
//       await refreshGuides();
//       if (newId != null) selectOrder(String(newId));
//       toast.success(t("toast.created", { name }));
//       setQuickOrderName("");
//       setOpen(false);
//     } catch (error) {
//       console.error("Create Order Guide API Error:", error);
//       toast.error(error?.message || t("toast.createFailed"));
//     } finally {
//       setIsCreating(false);
//     }
//   }

//   if (isLoading) {
//     return <LoadingState className="min-h-full">{t("loading")}</LoadingState>;
//   }

//   return (
//     <>
//       {selectedOrder ? (
//         <div className="h-full min-h-0 w-full min-w-0 overflow-hidden bg-background p-2 lg:p-3">
//           <OrderGuideProductsList
//             selectedOrder={selectedOrder}
//             selectedGroup={selectedGroup}
//             onOrderChange={selectOrder}
//             onGroupChange={setSelectedGroupId}
//             setQuickOrders={setQuickOrders}
//             userId={userId}
//             role={role}
//             onRefresh={refreshGuides}
//             onCreate={canCreate ? () => setOpen(true) : undefined}
//             canEdit
//             canDelete
//             canAddProducts
//             canPlaceOrder
//           />
//         </div>
//       ) : (
//         <div className="flex min-h-[calc(100svh-13rem)] items-center justify-center p-4 md:min-h-[calc(100vh-8rem)] md:p-6">
//           <Card className="w-full max-w-xl shadow-sm md:min-h-[320px]">
//             <CardHeader className="flex flex-col items-center justify-center pt-8 text-center md:pt-12">
//               <div className="icon-badge mb-5 size-16 md:mb-6 md:size-20">
//                 <Star className="size-8 md:size-10" />
//               </div>

//               <CardTitle className="text-2xl font-bold md:text-3xl">
//                 {t("title")}
//               </CardTitle>

//               <CardDescription className="mt-3 max-w-md text-sm leading-relaxed md:mt-4 md:text-base">
//                 {t("description")}
//               </CardDescription>
//             </CardHeader>

//             {canCreate ? (
//               <CardContent className="flex justify-center pb-8 pt-2 md:pb-12 md:pt-4">
//                 <Button
//                   size="lg"
//                   onClick={() => setOpen(true)}
//                   className="w-auto"
//                 >
//                   <Plus className="size-4" />
//                   {t("addOrderGuide")}
//                 </Button>
//               </CardContent>
//             ) : null}
//           </Card>
//         </div>
//       )}

//       {canCreate && (
//         <CreateQuickOrderDialog
//           open={open}
//           setOpen={setOpen}
//           quickOrderName={quickOrderName}
//           setQuickOrderName={setQuickOrderName}
//           handleSave={handleSave}
//           isCreating={isCreating}
//         />
//       )}
//     </>
//   );
// }

// function CreateQuickOrderDialog({
//   open,
//   setOpen,
//   quickOrderName,
//   setQuickOrderName,
//   handleSave,
//   isCreating,
// }) {
//   const t = useTranslations("orderGuide");

//   return (
//     <Dialog open={open} onOpenChange={(nextOpen) => !isCreating && setOpen(nextOpen)}>
//       <DialogContent className="sm:max-w-md" showCloseButton={!isCreating}>
//         <DialogHeader>
//           <DialogTitle>{t("createDialogTitle")}</DialogTitle>
//           <DialogDescription>{t("createDialogDescription")}</DialogDescription>
//         </DialogHeader>

//         <div className="space-y-2 py-2">
//           <Label htmlFor="quickOrderName">{t("nameLabel")}</Label>
//           <Input
//             id="quickOrderName"
//             placeholder={t("namePlaceholder")}
//             value={quickOrderName}
//             disabled={isCreating}
//             onChange={(e) => setQuickOrderName(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") handleSave();
//             }}
//           />
//         </div>

//         <DialogFooter>
//           <Button
//             variant="outline"
//             disabled={isCreating}
//             onClick={() => {
//               setQuickOrderName("");
//               setOpen(false);
//             }}
//           >
//             {t("cancel")}
//           </Button>
//           <Button onClick={handleSave} disabled={isCreating} aria-busy={isCreating}>
//             {isCreating && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
//             {isCreating ? t("creating") : t("createAction")}
//           </Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// }

// "use client";

// import { useState, useEffect } from "react";
// import { useSearchParams } from "next/navigation";
// import { useDispatch } from "react-redux";
// import { useTranslations } from "next-intl";
// import { Loader2, Plus, Star } from "lucide-react";
// import { toast } from "sonner";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { LoadingState } from "@/components/ui/loading-state";
// import { can } from "@/lib/permissions";
// import { useQuickOrders } from "@/app/context/app-context";
// // import { getAllOrderGuideProducts } from "@/lib/api/order-guides";
// import { OrderGuideProductsList } from "./OrderGuideProductsList";
// import { PostOrderGuide } from "../../redux/slices/postSlice";

// export function OrderGuide() {
//   const orderGuideId = useSearchParams().get("orderGuideId");

//   return <OrderGuideContent key={orderGuideId} initialOrderGuideId={orderGuideId} />;
// }

// function OrderGuideContent({ initialOrderGuideId }) {
//   const t = useTranslations("orderGuide");
//   const dispatch = useDispatch();
//   const { quickOrders, setQuickOrders, refreshQuickOrders } = useQuickOrders();
//   const [role, setRole] = useState(null);
//   const canCreate = can(role, "orderGuide.groups");
//   const [open, setOpen] = useState(false);
//   const [quickOrderName, setQuickOrderName] = useState("");
//   const [selectedOrderId, setSelectedOrderId] = useState(initialOrderGuideId);
//   const [selectedGroupId, setSelectedGroupId] = useState("all");
//   const [userId, setUserId] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isCreating, setIsCreating] = useState(false);

//   useEffect(() => {
//     refreshQuickOrders()
//       .catch((error) => console.error("Failed to load order guides:", error))
//       .finally(() => {
//         setRole(localStorage.getItem("roles"));
//         setUserId(localStorage.getItem("loggedInUser"));
//         setIsLoading(false);
//       });
//   }, [refreshQuickOrders]);

//   function refreshGuides() {
//     return refreshQuickOrders({ force: true })
//       .catch((error) => console.error("Failed to refresh order guides:", error));
//   }

//   function selectOrder(id) {
//     setSelectedOrderId(id);
//     setSelectedGroupId("all");
//   }

//   const selectedOrder = quickOrders.find((order) => order.id === selectedOrderId)
//     ?? quickOrders.find((order) => order.isDefault)
//     ?? quickOrders[0];
//   const selectedGroup = selectedOrder && (
//     selectedGroupId === "default"
//       ? {
//           id: "default",
//           name: t("default"),
//           products: selectedOrder.ungroupedItems ?? [],
//           isDefault: true,
//         }
//       : selectedOrder.groups.find((group) => group.id === selectedGroupId) ?? {
//           id: "all",
//           name: t("allGroup"),
//           // products: getAllOrderGuideProducts(selectedOrder),
//           products: GetOrderGuideList(selectedOrder),
//           isAll: true,
//         }
//   );



//   async function handleSave() {
//     if (!canCreate || isCreating) return;

//     const name = quickOrderName.trim();
//     if (!name) return;

//     if (!userId) {
//       toast.error(t("toast.userNotFound"));
//       return;
//     }
//     const custnmbr = localStorage.getItem("custnmbr");
//     if (!custnmbr) {
//       toast.error(t("toast.customerNotFound"));
//       return;
//     }
//     setIsCreating(true);
//     try {
//       const result = await dispatch(
//         PostOrderGuide({ name, custnmbr, createdBY: userId })
//       ).unwrap();

//       const newId = result.orderGuideID ?? result.data?.orderGuideID ?? result.id;
//       await refreshGuides();
//       if (newId != null) selectOrder(String(newId));
//       toast.success(t("toast.created", { name }));
//       setQuickOrderName("");
//       setOpen(false);
//     } catch (error) {
//       console.error("Create Order Guide API Error:", error);
//       // unwrap() throws the rejectWithValue payload: a string or the API error body
//       const message = typeof error === "string" ? error : error?.Msg || error?.message;
//       toast.error(message || t("toast.createFailed"));
//     } finally {
//       setIsCreating(false);
//     }
//   }

//   if (isLoading) {
//     return <LoadingState className="min-h-full">{t("loading")}</LoadingState>;
//   }

//   return (
//     <>
//       {selectedOrder ? (
//         <div className="h-full min-h-0 w-full min-w-0 overflow-hidden bg-background p-2 lg:p-3">
//           <OrderGuideProductsList
//             selectedOrder={selectedOrder}
//             selectedGroup={selectedGroup}
//             onOrderChange={selectOrder}
//             onGroupChange={setSelectedGroupId}
//             setQuickOrders={setQuickOrders}
//             userId={userId}
//             role={role}
//             onRefresh={refreshGuides}
//             onCreate={canCreate ? () => setOpen(true) : undefined}
//             canEdit
//             canDelete
//             canAddProducts
//             canPlaceOrder
//           />
//         </div>
//       ) : (
//         <div className="flex min-h-[calc(100svh-13rem)] items-center justify-center p-4 md:min-h-[calc(100vh-8rem)] md:p-6">
//           <Card className="w-full max-w-xl shadow-sm md:min-h-[320px]">
//             <CardHeader className="flex flex-col items-center justify-center pt-8 text-center md:pt-12">
//               <div className="icon-badge mb-5 size-16 md:mb-6 md:size-20">
//                 <Star className="size-8 md:size-10" />
//               </div>

//               <CardTitle className="text-2xl font-bold md:text-3xl">
//                 {t("title")}
//               </CardTitle>

//               <CardDescription className="mt-3 max-w-md text-sm leading-relaxed md:mt-4 md:text-base">
//                 {t("description")}
//               </CardDescription>
//             </CardHeader>

//             {canCreate ? (
//               <CardContent className="flex justify-center pb-8 pt-2 md:pb-12 md:pt-4">
//                 <Button
//                   size="lg"
//                   onClick={() => setOpen(true)}
//                   className="w-auto"
//                 >
//                   <Plus className="size-4" />
//                   {t("addOrderGuide")}
//                 </Button>
//               </CardContent>
//             ) : null}
//           </Card>
//         </div>
//       )}

//       {canCreate && (
//         <CreateQuickOrderDialog
//           open={open}
//           setOpen={setOpen}
//           quickOrderName={quickOrderName}
//           setQuickOrderName={setQuickOrderName}
//           handleSave={handleSave}
//           isCreating={isCreating}
//         />
//       )}
//     </>
//   );
// }

// function CreateQuickOrderDialog({
//   open,
//   setOpen,
//   quickOrderName,
//   setQuickOrderName,
//   handleSave,
//   isCreating,
// }) {
//   const t = useTranslations("orderGuide");

//   return (
//     <Dialog open={open} onOpenChange={(nextOpen) => !isCreating && setOpen(nextOpen)}>
//       <DialogContent className="sm:max-w-md" showCloseButton={!isCreating}>
//         <DialogHeader>
//           <DialogTitle>{t("createDialogTitle")}</DialogTitle>
//           <DialogDescription>{t("createDialogDescription")}</DialogDescription>
//         </DialogHeader>

//         <div className="space-y-2 py-2">
//           <Label htmlFor="quickOrderName">{t("nameLabel")}</Label>
//           <Input
//             id="quickOrderName"
//             placeholder={t("namePlaceholder")}
//             value={quickOrderName}
//             disabled={isCreating}
//             onChange={(e) => setQuickOrderName(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") handleSave();
//             }}
//           />
//         </div>

//         <DialogFooter>
//           <Button
//             variant="outline"
//             disabled={isCreating}
//             onClick={() => {
//               setQuickOrderName("");
//               setOpen(false);
//             }}
//           >
//             {t("cancel")}
//           </Button>
//           <Button onClick={handleSave} disabled={isCreating} aria-busy={isCreating}>
//             {isCreating && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
//             {isCreating ? t("creating") : t("createAction")}
//           </Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// }

// "use client";

// import { useState, useEffect } from "react";
// import { useSearchParams } from "next/navigation";
// import { useDispatch } from "react-redux";
// import { useTranslations } from "next-intl";
// import { Loader2, Plus, Star } from "lucide-react";
// import { toast } from "sonner";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { LoadingState } from "@/components/ui/loading-state";
// import { can } from "@/lib/permissions";
// import { useQuickOrders } from "@/app/context/app-context";
// import { OrderGuideProductsList } from "./OrderGuideProductsList";
// import { PostOrderGuide } from "../../redux/slices/postSlice";
// import { GetOrderGuideList } from "../../redux/slices/getSlice";

// // API item -> the product shape the UI uses
// function toProduct(item) {
//   const sku = item.itemNumber ?? item.itemnumber ?? item.ITEMNMBR ?? item.itemnmbr ?? "";
//   const name = item.itemName ?? item.itemname ?? item.ItemName ?? item.itemdesc ?? "";
//   const par = item.parValue ?? item.par;

//   return {
//     id: String(item.orderGroupItemID),
//     orderGroupItemID: item.orderGroupItemID,
//     orderGuideGroupID: item.orderGuideGroupID,
//     sku,
//     itemNumber: sku,
//     name,
//     itemName: name,
//     brand: item.brand ?? item.ppc_Brand ?? "",
//     unit: item.unit ?? item.uomschdl ?? item.UOMSCHDL ?? "unit",
//     packSize: item.packSize,
//     price: Number(item.price ?? item.qtybsuom ?? item.QTYBSUOM ?? 0) || 0,
//     category: item.category ?? item.mainGroup ?? item.MainGroup ?? "",
//     subcategory: item.subcategory ?? item.subGroup ?? item["Sub-Group"] ?? "",
//     image: item.image ?? item.Image ?? "",
//     quantity: Number(item.quantity ?? 0),
//     par: par == null ? null : String(par),
//     notes: item.notes ?? "",
//     essentialItems: Boolean(item.essentialItems),
//   };
// }

// // API order guide -> the shape the UI uses
// function toOrderGuide(guide) {
//   if (!Array.isArray(guide.groups)) {
//     console.warn("Order guide has no groups array, check the API response:", guide);
//   }
//   const ungroupedItems = (guide.items ?? []).map(toProduct);

//   return {
//     id: String(guide.orderGuideID),
//     orderGuideID: guide.orderGuideID,
//     name: guide.name,
//     custnmbr: guide.custnmbr,
//     sequence: guide.sequence,
//     isDefault: String(guide.defaultOrderGuide ?? "").trim().toUpperCase() === "Y",
//     // isDefault: Boolean(guide.isDefault ?? guide.quickOrder),
//     updatedAt: guide.updatedDTS || guide.createdDTS,
//     ungroupedItems,
//     ungroupedCount: ungroupedItems.length,
//     groups: (guide.groups ?? []).map((group) => ({
//       id: String(group.orderGuideGroupID),
//       name: group.name,
//       products: (group.items ?? []).map(toProduct),
//     })),
//   };
// }

// export function OrderGuide() {
//   const orderGuideId = useSearchParams().get("orderGuideId");

//   return <OrderGuideContent key={orderGuideId} initialOrderGuideId={orderGuideId} />;
// }

// function OrderGuideContent({ initialOrderGuideId }) {
//   const t = useTranslations("orderGuide");
//   const dispatch = useDispatch();
//   const { quickOrders, setQuickOrders } = useQuickOrders();
//   const [role, setRole] = useState(null);
//   const canCreate = can(role, "orderGuide.groups");
//   const [open, setOpen] = useState(false);
//   const [quickOrderName, setQuickOrderName] = useState("");
//   const [selectedOrderId, setSelectedOrderId] = useState(initialOrderGuideId);
//   const [selectedGroupId, setSelectedGroupId] = useState("all");
//   const [userId, setUserId] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isCreating, setIsCreating] = useState(false);

//   async function refreshGuides() {
//     try {
//       const guides = await dispatch(GetOrderGuideList()).unwrap();
//       setQuickOrders(guides.map(toOrderGuide));
//     } catch (error) {
//       console.error("Failed to load order guides:", error);
//     }
//   }

//   useEffect(() => {
//     refreshGuides().finally(() => {
//       setRole(localStorage.getItem("roles"));
//       setUserId(localStorage.getItem("loggedInUser"));
//       setIsLoading(false);
//     });
//     // Load once when the page opens
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   function selectOrder(id) {
//     setSelectedOrderId(id);
//     setSelectedGroupId("all");
//   }

//   const selectedOrder = quickOrders.find((order) => order.id === selectedOrderId)
//     ?? quickOrders.find((order) => order.isDefault)
//     ?? quickOrders[0];
//   const selectedGroup = selectedOrder && (
//     selectedGroupId === "default"
//       ? {
//           id: "default",
//           name: t("default"),
//           products: selectedOrder.ungroupedItems ?? [],
//           isDefault: true,
//         }
//       : selectedOrder.groups.find((group) => group.id === selectedGroupId) ?? {
//           id: "all",
//           name: t("allGroup"),
//           products: selectedOrder.ungroupedItems ?? [],
//           isAll: true,
//         }
//   );



//   async function handleSave() {
//     if (!canCreate || isCreating) return;

//     const name = quickOrderName.trim();
//     if (!name) return;

//     if (!userId) {
//       toast.error(t("toast.userNotFound"));
//       return;
//     }
//     const custnmbr = localStorage.getItem("custnmbr");
//     if (!custnmbr) {
//       toast.error(t("toast.customerNotFound"));
//       return;
//     }
//     setIsCreating(true);
//     try {
//       const result = await dispatch(
//         PostOrderGuide({ name, custnmbr, createdBY: userId })
//       ).unwrap();

//       const newId = result.orderGuideID ?? result.data?.orderGuideID ?? result.id;
//       await refreshGuides();
//       if (newId != null) selectOrder(String(newId));
//       toast.success(t("toast.created", { name }));
//       setQuickOrderName("");
//       setOpen(false);
//     } catch (error) {
//       console.error("Create Order Guide API Error:", error);
//       // unwrap() throws the rejectWithValue payload: a string or the API error body
//       const message = typeof error === "string" ? error : error?.Msg || error?.message;
//       toast.error(message || t("toast.createFailed"));
//     } finally {
//       setIsCreating(false);
//     }
//   }

//   if (isLoading) {
//     return <LoadingState className="min-h-full">{t("loading")}</LoadingState>;
//   }

//   return (
//     <>
//       {selectedOrder ? (
//         <div className="h-full min-h-0 w-full min-w-0 overflow-hidden bg-background p-2 lg:p-3">
//           <OrderGuideProductsList
//             selectedOrder={selectedOrder}
//             selectedGroup={selectedGroup}
//             onOrderChange={selectOrder}
//             onGroupChange={setSelectedGroupId}
//             setQuickOrders={setQuickOrders}
//             userId={userId}
//             role={role}
//             onRefresh={refreshGuides}
//             onCreate={canCreate ? () => setOpen(true) : undefined}
//             canEdit
//             canDelete
//             canAddProducts
//             canPlaceOrder
//           />
//         </div>
//       ) : (
//         <div className="flex min-h-[calc(100svh-13rem)] items-center justify-center p-4 md:min-h-[calc(100vh-8rem)] md:p-6">
//           <Card className="w-full max-w-xl shadow-sm md:min-h-[320px]">
//             <CardHeader className="flex flex-col items-center justify-center pt-8 text-center md:pt-12">
//               <div className="icon-badge mb-5 size-16 md:mb-6 md:size-20">
//                 <Star className="size-8 md:size-10" />
//               </div>

//               <CardTitle className="text-2xl font-bold md:text-3xl">
//                 {t("title")}
//               </CardTitle>

//               <CardDescription className="mt-3 max-w-md text-sm leading-relaxed md:mt-4 md:text-base">
//                 {t("description")}
//               </CardDescription>
//             </CardHeader>

//             {canCreate ? (
//               <CardContent className="flex justify-center pb-8 pt-2 md:pb-12 md:pt-4">
//                 <Button
//                   size="lg"
//                   onClick={() => setOpen(true)}
//                   className="w-auto"
//                 >
//                   <Plus className="size-4" />
//                   {t("addOrderGuide")}
//                 </Button>
//               </CardContent>
//             ) : null}
//           </Card>
//         </div>
//       )}

//       {canCreate && (
//         <CreateQuickOrderDialog
//           open={open}
//           setOpen={setOpen}
//           quickOrderName={quickOrderName}
//           setQuickOrderName={setQuickOrderName}
//           handleSave={handleSave}
//           isCreating={isCreating}
//         />
//       )}
//     </>
//   );
// }

// function CreateQuickOrderDialog({
//   open,
//   setOpen,
//   quickOrderName,
//   setQuickOrderName,
//   handleSave,
//   isCreating,
// }) {
//   const t = useTranslations("orderGuide");

//   return (
//     <Dialog open={open} onOpenChange={(nextOpen) => !isCreating && setOpen(nextOpen)}>
//       <DialogContent className="sm:max-w-md" showCloseButton={!isCreating}>
//         <DialogHeader>
//           <DialogTitle>{t("createDialogTitle")}</DialogTitle>
//           <DialogDescription>{t("createDialogDescription")}</DialogDescription>
//         </DialogHeader>

//         <div className="space-y-2 py-2">
//           <Label htmlFor="quickOrderName">{t("nameLabel")}</Label>
//           <Input
//             id="quickOrderName"
//             placeholder={t("namePlaceholder")}
//             value={quickOrderName}
//             disabled={isCreating}
//             onChange={(e) => setQuickOrderName(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") handleSave();
//             }}
//           />
//         </div>

//         <DialogFooter>
//           <Button
//             variant="outline"
//             disabled={isCreating}
//             onClick={() => {
//               setQuickOrderName("");
//               setOpen(false);
//             }}
//           >
//             {t("cancel")}
//           </Button>
//           <Button onClick={handleSave} disabled={isCreating} aria-busy={isCreating}>
//             {isCreating && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
//             {isCreating ? t("creating") : t("createAction")}
//           </Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// }
"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { useTranslations } from "next-intl";
import { Loader2, Plus, Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadingState } from "@/components/ui/loading-state";
import { can } from "@/lib/permissions";
import { useQuickOrders } from "@/app/context/app-context";
import { OrderGuideProductsList } from "./OrderGuideProductsList";
import { PostOrderGuide } from "../../redux/slices/postSlice";
import { GetOrderGuideList } from "../../redux/slices/getSlice";

// API item -> the product shape the UI uses
function toProduct(item) {
  const sku = item.itemNumber ?? item.itemnumber ?? item.ITEMNMBR ?? item.itemnmbr ?? "";
  const name = item.itemName ?? item.itemname ?? item.ItemName ?? item.itemdesc ?? "";
  const par = item.parValue ?? item.par;

  return {
    id: String(item.orderGroupItemID),
    orderGroupItemID: item.orderGroupItemID,
    orderGuideGroupID: item.orderGuideGroupID,
    sku,
    itemNumber: sku,
    name,
    itemName: name,
    brand: item.brand ?? item.ppc_Brand ?? "",
    unit: item.unit ?? item.uomschdl ?? item.UOMSCHDL ?? "unit",
    packSize: item.packSize,
    price: Number(item.price ?? item.qtybsuom ?? item.QTYBSUOM ?? 0) || 0,
    category: item.category ?? item.mainGroup ?? item.MainGroup ?? "",
    subcategory: item.subcategory ?? item.subGroup ?? item["Sub-Group"] ?? "",
    image: item.image ?? item.Image ?? "",
    quantity: Number(item.quantity ?? 0),
    par: par == null ? null : String(par),
    notes: item.notes ?? "",
    essentialItems: Boolean(item.essentialItems),
    quickOrder: item.quickOrder === "Y" ? "Y" : "N",
  };
}

// API order guide -> the shape the UI uses
function toOrderGuide(guide) {
  if (!Array.isArray(guide.groups)) {
    console.warn("Order guide has no groups array, check the API response:", guide);
  }
  const ungroupedItems = (guide.items ?? []).map(toProduct);

  return {
    id: String(guide.orderGuideID),
    orderGuideID: guide.orderGuideID,
    name: guide.name,
    custnmbr: guide.custnmbr,
    sequence: guide.sequence,
    isDefault: String(guide.defaultOrderGuide ?? "").trim().toUpperCase() === "Y",
    updatedAt: guide.updatedDTS || guide.createdDTS,
    ungroupedItems,
    ungroupedCount: ungroupedItems.length,
    groups: (guide.groups ?? []).map((group) => ({
      id: String(group.orderGuideGroupID),
      name: group.name,
      products: (group.items ?? []).map(toProduct),
    })),
  };
}

// export function OrderGuide() {
//   const orderGuideId = useSearchParams().get("orderGuideId");

//   return <OrderGuideContent key={orderGuideId} initialOrderGuideId={orderGuideId} />;
// }
export function OrderGuide() {
  const searchParams = useSearchParams();
  const orderGuideId = searchParams.get("orderGuideId");
  const groupId = searchParams.get("groupId");

  return (
    <OrderGuideContent
      key={`${orderGuideId}-${groupId}`}
      initialOrderGuideId={orderGuideId}
      initialGroupId={groupId}
    />
  );
}

// function OrderGuideContent({ initialOrderGuideId }) {
function OrderGuideContent({ initialOrderGuideId, initialGroupId }) {
  const t = useTranslations("orderGuide");
  const dispatch = useDispatch();
  const { quickOrders, setQuickOrders } = useQuickOrders();
  const [role, setRole] = useState(null);
  const canCreate = can(role, "orderGuide.groups");
  const [open, setOpen] = useState(false);
  const [quickOrderName, setQuickOrderName] = useState("");
  // const [selectedOrderId, setSelectedOrderId] = useState(initialOrderGuideId);
  // const [selectedGroupId, setSelectedGroupId] = useState("all");
   const [selectedOrderId, setSelectedOrderId] = useState(initialOrderGuideId);
  const [selectedGroupId, setSelectedGroupId] = useState(initialGroupId ?? "all");
  const [userId, setUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  async function refreshGuides() {
    try {
      const guides = await dispatch(GetOrderGuideList()).unwrap();
      setQuickOrders(guides.map(toOrderGuide));
    } catch (error) {
      console.error("Failed to load order guides:", error);
    }
  }

  useEffect(() => {
    refreshGuides().finally(() => {
      setRole(localStorage.getItem("roles"));
      setUserId(localStorage.getItem("loggedInUser"));
      setIsLoading(false);
    });
    // Load once when the page opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function selectOrder(id) {
    setSelectedOrderId(id);
    setSelectedGroupId("all");
  }

  const selectedOrder = quickOrders.find((order) => order.id === selectedOrderId)
    ?? quickOrders.find((order) => order.isDefault)
    ?? quickOrders[0];

  // "All groups" = Default (ungrouped) items + the items of every named group
  const allGroupsProducts = useMemo(
    () => [
      ...(selectedOrder?.ungroupedItems ?? []),
      ...(selectedOrder?.groups ?? []).flatMap((group) => group.products),
    ],
    [selectedOrder],
  );

  const selectedGroup = selectedOrder && (
    selectedGroupId === "default"
      ? {
          id: "default",
          name: t("default"),
          products: selectedOrder.ungroupedItems ?? [],
          isDefault: true,
        }
      : selectedOrder.groups.find((group) => group.id === selectedGroupId) ?? {
          id: "all",
          name: t("allGroup"),
          products: allGroupsProducts,
          isAll: true,
        }
  );

  async function handleSave() {
    if (!canCreate || isCreating) return;

    const name = quickOrderName.trim();
    if (!name) return;

    if (!userId) {
      toast.error(t("toast.userNotFound"));
      return;
    }
    const custnmbr = localStorage.getItem("custnmbr");
    if (!custnmbr) {
      toast.error(t("toast.customerNotFound"));
      return;
    }
    setIsCreating(true);
    try {
      const result = await dispatch(
        PostOrderGuide({ name, custnmbr, createdBY: userId })
      ).unwrap();

      const newId = result.orderGuideID ?? result.data?.orderGuideID ?? result.id;
      await refreshGuides();
      if (newId != null) selectOrder(String(newId));
      toast.success(t("toast.created", { name }));
      setQuickOrderName("");
      setOpen(false);
    } catch (error) {
      console.error("Create Order Guide API Error:", error);
      // unwrap() throws the rejectWithValue payload: a string or the API error body
      const message = typeof error === "string" ? error : error?.Msg || error?.message;
      toast.error(message || t("toast.createFailed"));
    } finally {
      setIsCreating(false);
    }
  }

  if (isLoading) {
    return <LoadingState className="min-h-full">{t("loading")}</LoadingState>;
  }

  return (
    <>
      {selectedOrder ? (
        <div className="h-full min-h-0 w-full min-w-0 overflow-hidden bg-background p-2 lg:p-3">
          <OrderGuideProductsList
            selectedOrder={selectedOrder}
            selectedGroup={selectedGroup}
            onOrderChange={selectOrder}
            onGroupChange={setSelectedGroupId}
            setQuickOrders={setQuickOrders}
            userId={userId}
            role={role}
            onRefresh={refreshGuides}
            onCreate={canCreate ? () => setOpen(true) : undefined}
            canEdit
            canDelete
            canAddProducts
            canPlaceOrder
          />
        </div>
      ) : (
        <div className="flex min-h-[calc(100svh-13rem)] items-center justify-center p-4 md:min-h-[calc(100vh-8rem)] md:p-6">
          <Card className="w-full max-w-xl shadow-sm md:min-h-[320px]">
            <CardHeader className="flex flex-col items-center justify-center pt-8 text-center md:pt-12">
              <div className="icon-badge mb-5 size-16 md:mb-6 md:size-20">
                <Star className="size-8 md:size-10" />
              </div>

              <CardTitle className="text-2xl font-bold md:text-3xl">
                {t("title")}
              </CardTitle>

              <CardDescription className="mt-3 max-w-md text-sm leading-relaxed md:mt-4 md:text-base">
                {t("description")}
              </CardDescription>
            </CardHeader>

            {canCreate ? (
              <CardContent className="flex justify-center pb-8 pt-2 md:pb-12 md:pt-4">
                <Button
                  size="lg"
                  onClick={() => setOpen(true)}
                  className="w-auto"
                >
                  <Plus className="size-4" />
                  {t("addOrderGuide")}
                </Button>
              </CardContent>
            ) : null}
          </Card>
        </div>
      )}

      {canCreate && (
        <CreateQuickOrderDialog
          open={open}
          setOpen={setOpen}
          quickOrderName={quickOrderName}
          setQuickOrderName={setQuickOrderName}
          handleSave={handleSave}
          isCreating={isCreating}
        />
      )}
    </>
  );
}

function CreateQuickOrderDialog({
  open,
  setOpen,
  quickOrderName,
  setQuickOrderName,
  handleSave,
  isCreating,
}) {
  const t = useTranslations("orderGuide");

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !isCreating && setOpen(nextOpen)}>
      <DialogContent className="sm:max-w-md" showCloseButton={!isCreating}>
        <DialogHeader>
          <DialogTitle>{t("createDialogTitle")}</DialogTitle>
          <DialogDescription>{t("createDialogDescription")}</DialogDescription>
        </DialogHeader>

        <div className="space-y-2 py-2">
          <Label htmlFor="quickOrderName">{t("nameLabel")}</Label>
          <Input
            id="quickOrderName"
            placeholder={t("namePlaceholder")}
            value={quickOrderName}
            disabled={isCreating}
            onChange={(e) => setQuickOrderName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
            }}
          />
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            disabled={isCreating}
            onClick={() => {
              setQuickOrderName("");
              setOpen(false);
            }}
          >
            {t("cancel")}
          </Button>
          <Button onClick={handleSave} disabled={isCreating} aria-busy={isCreating}>
            {isCreating && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            {isCreating ? t("creating") : t("createAction")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}