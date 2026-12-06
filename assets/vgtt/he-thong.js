/* Vạn Giới Toán Tiên – 【 HỆ THỐNG 】 kiến thức từng chương (web bản 95 – 26/11/2026)
   Viết theo SGK Kết nối tri thức với cuộc sống: mỗi chương chia theo từng Bài (định nghĩa, định lí, công thức,
   quy tắc, lưu ý) + mục "⭐ Hay dùng khi làm bài". Khoá "<lớp>|<chương>" giống assets/vgtt/bi-kip.js.
   Nạp khi học sinh mở 🖥 Hệ thống lần đầu (assets/tro-choi.js bản 16). */
window.VG_HETHONG = {
"6|0": {
"ten": "Chương I. Tập hợp các số tự nhiên",
"sgk": "Toán 6 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 1. Tập hợp",
"l": [
"**Tập hợp:** nhóm các đối tượng xác định; mỗi đối tượng là một **phần tử**. Tên tập hợp viết bằng chữ in hoa $A, B, C, \\dots$",
"**Kí hiệu thuộc:** $a \\in A$ đọc là “$a$ thuộc $A$”; $b \\notin A$ đọc là “$b$ không thuộc $A$”",
"**Cách 1 – Liệt kê:** viết các phần tử trong dấu $\\{\\ \\}$, cách nhau bởi dấu “;”, mỗi phần tử chỉ viết **một lần**, thứ tự tuỳ ý. Ví dụ $A = \\{0; 1; 2; 3\\}$",
"**Cách 2 – Chỉ ra tính chất đặc trưng:** $A = \\{x \\in \\mathbb N \\mid x < 4\\}$",
"**Tập số tự nhiên:** $\\mathbb N = \\{0; 1; 2; 3; \\dots\\}$; $\\ \\mathbb N^* = \\{1; 2; 3; \\dots\\}$ (không có số 0)",
"**Số phần tử:** đếm các phần tử sau khi đã liệt kê (mỗi phần tử đếm một lần)"
]
},
{
"t": "Bài 2. Cách ghi số tự nhiên",
"l": [
"**Hệ thập phân:** dùng 10 chữ số $0; 1; 2; \\dots; 9$; cứ 10 đơn vị ở một hàng thì bằng 1 đơn vị ở hàng liền trước",
"**Cấu tạo số:** $\\overline{ab} = a \\cdot 10 + b$; $\\ \\overline{abc} = a \\cdot 100 + b \\cdot 10 + c$ (với $a \\ne 0$)",
"**Phân biệt:** **chữ số** hàng trăm của $2\\,357$ là $3$; còn **số trăm** của $2\\,357$ là $23$",
"**Số La Mã:** $\\mathrm I = 1$, $\\mathrm V = 5$, $\\mathrm X = 10$; chữ số nhỏ đứng **trước** chữ số lớn thì trừ ($\\mathrm{IV} = 4$, $\\mathrm{IX} = 9$), đứng **sau** thì cộng ($\\mathrm{VI} = 6$, $\\mathrm{XI} = 11$); không viết một chữ số quá 3 lần liền nhau"
]
},
{
"t": "Bài 3. Thứ tự trong tập hợp các số tự nhiên",
"l": [
"**So sánh:** với hai số tự nhiên $a, b$ khác nhau thì $a < b$ hoặc $a > b$; trên tia số, điểm $a$ nằm bên trái điểm $b$ khi $a < b$",
"**Bắc cầu:** nếu $a < b$ và $b < c$ thì $a < c$",
"**Liền trước, liền sau:** mỗi số tự nhiên có đúng một số liền sau; mỗi số tự nhiên khác 0 có đúng một số liền trước; số 0 là số tự nhiên nhỏ nhất",
"**Kí hiệu:** $a \\le b$ nghĩa là $a < b$ hoặc $a = b$; $\\ a \\ge b$ nghĩa là $a > b$ hoặc $a = b$"
]
},
{
"t": "Bài 4. Phép cộng và phép trừ số tự nhiên",
"l": [
"**Tính chất phép cộng:** giao hoán $a + b = b + a$; kết hợp $(a + b) + c = a + (b + c)$; cộng với 0: $a + 0 = a$",
"**Phép trừ:** $a - b = c$ (với $a \\ge b$); số bị trừ $=$ hiệu $+$ số trừ; số trừ $=$ số bị trừ $-$ hiệu",
"**Tìm số hạng chưa biết:** $x + b = a$ thì $x = a - b$"
]
},
{
"t": "Bài 5. Phép nhân và phép chia số tự nhiên",
"l": [
"**Tính chất phép nhân:** giao hoán $ab = ba$; kết hợp $(ab)c = a(bc)$; nhân với 1: $a \\cdot 1 = a$",
"**Phân phối:** $a(b + c) = ab + ac$; $\\ a(b - c) = ab - ac$",
"**Phép chia hết:** $a = b \\cdot q$ (với $b \\ne 0$): $a$ là số bị chia, $b$ là số chia, $q$ là thương",
"**Phép chia có dư:** $a = b \\cdot q + r$ với $0 < r < b$; nói chung luôn có $0 \\le r < b$ (khi $r = 0$ là phép chia hết)"
]
},
{
"t": "Bài 6. Luỹ thừa với số mũ tự nhiên",
"l": [
"**Định nghĩa:** $a^n = \\underbrace{a \\cdot a \\cdots a}_{n \\text{ thừa số}}$ $(n \\in \\mathbb N^*)$; $a$ là cơ số, $n$ là số mũ",
"**Quy ước:** $a^1 = a$; $\\ a^0 = 1$ $(a \\ne 0)$; $a^2$ đọc là “$a$ bình phương”, $a^3$ đọc là “$a$ lập phương”",
"**Nhân hai luỹ thừa cùng cơ số:** $a^m \\cdot a^n = a^{m+n}$ (giữ nguyên cơ số, **cộng** số mũ)",
"**Chia hai luỹ thừa cùng cơ số:** $a^m : a^n = a^{m-n}$ $(a \\ne 0,\\ m \\ge n)$ (giữ nguyên cơ số, **trừ** số mũ)",
"**Luỹ thừa của 10:** $10^n = 1\\underbrace{00\\dots0}_{n \\text{ chữ số } 0}$"
]
},
{
"t": "Bài 7. Thứ tự thực hiện các phép tính",
"l": [
"**Không có dấu ngoặc:** luỹ thừa trước, rồi đến nhân và chia (từ trái sang phải), cuối cùng là cộng và trừ (từ trái sang phải)",
"**Có dấu ngoặc:** làm trong ngoặc tròn $(\\ )$ trước, rồi ngoặc vuông $[\\ ]$, cuối cùng ngoặc nhọn $\\{\\ \\}$",
"**Lưu ý:** chỉ có cộng, trừ (hoặc chỉ có nhân, chia) thì làm lần lượt **từ trái sang phải**"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Đếm số hạng** của dãy cách đều: $(\\text{số cuối} - \\text{số đầu}) : \\text{khoảng cách} + 1$",
"**Tổng dãy cách đều:** $(\\text{số đầu} + \\text{số cuối}) \\cdot \\text{số số hạng} : 2$",
"**Tính nhanh:** nhóm các số có tổng tròn chục, tròn trăm; dùng $ab + ac = a(b + c)$ để đặt thừa số chung",
"**So sánh luỹ thừa:** đưa về cùng cơ số (so sánh số mũ) hoặc cùng số mũ (so sánh cơ số)"
]
}
]
},
"6|1": {
"ten": "Chương II. Tính chia hết trong tập hợp các số tự nhiên",
"sgk": "Toán 6 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 8. Quan hệ chia hết và tính chất",
"l": [
"**Chia hết:** $a$ chia hết cho $b$ $(b \\ne 0)$ khi có số tự nhiên $k$ để $a = b \\cdot k$; kí hiệu $a \\ \\vdots\\ b$. Khi đó $a$ là **bội** của $b$, $b$ là **ước** của $a$",
"**Kí hiệu:** $\\text{Ư}(a)$ là tập các ước của $a$; $\\ \\text{B}(a)$ là tập các bội của $a$",
"**Tìm ước của $a$ $(a > 1)$:** lần lượt chia $a$ cho $1; 2; 3; \\dots; a$; phép chia nào hết thì số chia là ước",
"**Tìm bội của $a$ $(a \\ne 0)$:** nhân $a$ lần lượt với $0; 1; 2; 3; \\dots$",
"**Tính chất 1 (tổng, hiệu):** nếu $a \\ \\vdots\\ m$ và $b \\ \\vdots\\ m$ thì $(a + b) \\ \\vdots\\ m$ và $(a - b) \\ \\vdots\\ m$",
"**Tính chất 2:** nếu $a \\ \\vdots\\ m$ và $b$ **không** chia hết cho $m$ thì $a + b$ và $a - b$ **không** chia hết cho $m$",
"**Mở rộng:** tính chất 1 đúng cho tổng nhiều số; tính chất 2 đúng khi tổng chỉ có **đúng một** số hạng không chia hết cho $m$"
]
},
{
"t": "Bài 9. Dấu hiệu chia hết",
"l": [
"**Chia hết cho 2:** chữ số tận cùng là $0; 2; 4; 6; 8$ (số chẵn)",
"**Chia hết cho 5:** chữ số tận cùng là $0$ hoặc $5$",
"**Chia hết cho cả 2 và 5:** chữ số tận cùng là $0$",
"**Chia hết cho 9:** tổng các chữ số chia hết cho 9",
"**Chia hết cho 3:** tổng các chữ số chia hết cho 3 (số chia hết cho 9 thì chia hết cho 3, điều ngược lại không đúng)"
]
},
{
"t": "Bài 10. Số nguyên tố",
"l": [
"**Số nguyên tố:** số tự nhiên **lớn hơn 1**, chỉ có hai ước là $1$ và chính nó",
"**Hợp số:** số tự nhiên lớn hơn 1, có **nhiều hơn hai** ước",
"**Lưu ý:** số $0$ và số $1$ không là số nguyên tố, cũng không là hợp số; $2$ là số nguyên tố chẵn duy nhất",
"**Các số nguyên tố nhỏ hơn 30:** $2; 3; 5; 7; 11; 13; 17; 19; 23; 29$",
"**Phân tích ra thừa số nguyên tố:** viết số đó thành tích các thừa số nguyên tố (theo sơ đồ cây hoặc cột dọc), gọn bằng luỹ thừa, ví dụ $60 = 2^2 \\cdot 3 \\cdot 5$",
"**Duy nhất:** dù phân tích bằng cách nào cũng được cùng một kết quả (không kể thứ tự các thừa số)"
]
},
{
"t": "Bài 11. Ước chung. Ước chung lớn nhất",
"l": [
"**Ước chung:** $\\text{ƯC}(a, b)$ là tập các số vừa là ước của $a$ vừa là ước của $b$",
"**ƯCLN:** số lớn nhất trong tập ước chung, kí hiệu $\\text{ƯCLN}(a, b)$; luôn có $\\text{ƯC}(a, b) = \\text{Ư}(\\text{ƯCLN}(a, b))$",
"**Tìm ƯCLN:** phân tích mỗi số ra thừa số nguyên tố; chọn các thừa số nguyên tố **chung**; lấy mỗi thừa số với số mũ **nhỏ nhất**; tích đó là ƯCLN",
"**Đặc biệt:** nếu $a \\ \\vdots\\ b$ thì $\\text{ƯCLN}(a, b) = b$; $\\ \\text{ƯCLN}(a, 1) = 1$",
"**Nguyên tố cùng nhau:** hai số có $\\text{ƯCLN} = 1$",
"**Phân số tối giản:** $\\dfrac ab$ tối giản khi $\\text{ƯCLN}(a, b) = 1$; rút gọn về tối giản bằng cách chia cả tử và mẫu cho $\\text{ƯCLN}$ của chúng"
]
},
{
"t": "Bài 12. Bội chung. Bội chung nhỏ nhất",
"l": [
"**Bội chung:** $\\text{BC}(a, b)$ là tập các số vừa là bội của $a$ vừa là bội của $b$",
"**BCNN:** số **nhỏ nhất khác 0** trong tập bội chung, kí hiệu $\\text{BCNN}(a, b)$; luôn có $\\text{BC}(a, b) = \\text{B}(\\text{BCNN}(a, b))$",
"**Tìm BCNN:** phân tích mỗi số ra thừa số nguyên tố; chọn các thừa số nguyên tố **chung và riêng**; lấy mỗi thừa số với số mũ **lớn nhất**; tích đó là BCNN",
"**Đặc biệt:** nếu $a \\ \\vdots\\ b$ thì $\\text{BCNN}(a, b) = a$; hai số nguyên tố cùng nhau thì $\\text{BCNN}(a, b) = a \\cdot b$",
"**Quy đồng mẫu phân số:** lấy mẫu chung là $\\text{BCNN}$ của các mẫu; nhân tử và mẫu của mỗi phân số với thừa số phụ tương ứng"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Số ước:** nếu $n = a^x \\cdot b^y \\cdot c^z$ ($a, b, c$ là các số nguyên tố khác nhau) thì $n$ có $(x + 1)(y + 1)(z + 1)$ ước",
"**Nhận dạng bài toán:** chia đều nhiều nhất, cắt thành phần lớn nhất thì dùng **ƯCLN**; xếp hàng vừa đủ, gặp lại cùng lúc, số nhỏ nhất chia hết cho nhiều số thì dùng **BCNN**",
"**Liên hệ:** $\\text{ƯCLN}(a, b) \\cdot \\text{BCNN}(a, b) = a \\cdot b$ (mở rộng, dùng để kiểm tra nhanh)",
"**Bài toán có dư:** $x$ chia cho $a, b$ đều dư $r$ thì $x - r \\in \\text{BC}(a, b)$"
]
}
]
},
"7|0": {
"ten": "Chương I. Số hữu tỉ",
"sgk": "Toán 7 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 1. Tập hợp các số hữu tỉ",
"l": [
"**Số hữu tỉ:** số viết được dưới dạng phân số $\\dfrac ab$ với $a, b \\in \\mathbb Z$, $b \\ne 0$; tập các số hữu tỉ kí hiệu $\\mathbb Q$",
"**Quan hệ:** $\\mathbb N \\subset \\mathbb Z \\subset \\mathbb Q$; mỗi số nguyên, số thập phân hữu hạn đều là số hữu tỉ",
"**Biểu diễn trên trục số:** mỗi số hữu tỉ ứng với một điểm; điểm biểu diễn $x$ gọi là điểm $x$",
"**Số đối:** số đối của $x$ là $-x$; $\\ -(-x) = x$; hai số đối nhau nằm về hai phía và cách đều điểm $0$",
"**So sánh:** viết hai số về hai phân số cùng mẫu **dương** rồi so sánh tử; $x < y$ thì trên trục số (nằm ngang) điểm $x$ ở bên trái điểm $y$",
"**Dấu:** số hữu tỉ lớn hơn 0 là số dương, nhỏ hơn 0 là số âm; số $0$ không là số dương cũng không là số âm"
]
},
{
"t": "Bài 2. Cộng, trừ, nhân, chia số hữu tỉ",
"l": [
"**Cộng, trừ:** viết các số hữu tỉ dưới dạng phân số rồi cộng, trừ phân số: $\\dfrac ab + \\dfrac cd = \\dfrac{ad + bc}{bd}$",
"**Tính chất phép cộng:** giao hoán, kết hợp, cộng với 0, cộng với số đối: $x + (-x) = 0$",
"**Nhân:** $\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$; tính chất giao hoán, kết hợp, nhân với 1, phân phối $x(y + z) = xy + xz$",
"**Chia:** $\\dfrac ab : \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$ $(c \\ne 0)$ – nhân với **số nghịch đảo** của số chia",
"**Số nghịch đảo:** số nghịch đảo của $x \\ne 0$ là $\\dfrac 1x$, vì $x \\cdot \\dfrac 1x = 1$",
"**Quy tắc dấu ngoặc:** bỏ ngoặc có dấu $-$ đằng trước thì **đổi dấu** mọi số hạng trong ngoặc; có dấu $+$ thì giữ nguyên"
]
},
{
"t": "Bài 3. Luỹ thừa với số mũ tự nhiên của một số hữu tỉ",
"l": [
"**Định nghĩa:** $x^n = \\underbrace{x \\cdot x \\cdots x}_{n \\text{ thừa số}}$ $(n \\in \\mathbb N,\\ n > 1)$; quy ước $x^1 = x$, $x^0 = 1$ $(x \\ne 0)$",
"**Luỹ thừa của phân số:** $\\left(\\dfrac ab\\right)^n = \\dfrac{a^n}{b^n}$",
"**Tích hai luỹ thừa cùng cơ số:** $x^m \\cdot x^n = x^{m+n}$",
"**Thương hai luỹ thừa cùng cơ số:** $x^m : x^n = x^{m-n}$ $(x \\ne 0,\\ m \\ge n)$",
"**Luỹ thừa của luỹ thừa:** $\\left(x^m\\right)^n = x^{m \\cdot n}$",
"**Dấu:** luỹ thừa bậc chẵn của số âm là số dương; bậc lẻ của số âm là số âm"
]
},
{
"t": "Bài 4. Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",
"l": [
"**Thứ tự:** luỹ thừa, rồi nhân chia, rồi cộng trừ; có ngoặc thì làm $(\\ )$, rồi $[\\ ]$, rồi $\\{\\ \\}$ (như với số tự nhiên)",
"**Quy tắc chuyển vế:** chuyển một số hạng từ vế này sang vế kia của một đẳng thức thì phải **đổi dấu** số hạng đó",
"**Áp dụng:** $x + a = b$ thì $x = b - a$; $\\ x - a = b$ thì $x = b + a$",
"**Tìm thừa số:** $a \\cdot x = b$ $(a \\ne 0)$ thì $x = b : a$"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Luỹ thừa của tích, thương** (mở rộng): $(x \\cdot y)^n = x^n \\cdot y^n$; $\\ (x : y)^n = x^n : y^n$ $(y \\ne 0)$",
"**Bình phương bằng nhau:** $X^2 = c^2$ thì $X = c$ hoặc $X = -c$",
"**Tính nhanh:** nhóm các số hạng có tổng tròn; đặt thừa số chung $ab + ac = a(b + c)$",
"**So sánh hai phân số âm:** đổi sang so sánh hai số đối (dương) rồi **đảo chiều**"
]
}
]
},
"7|1": {
"ten": "Chương II. Số thực",
"sgk": "Toán 7 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 5. Làm quen với số thập phân vô hạn tuần hoàn",
"l": [
"**Số thập phân hữu hạn:** chỉ có hữu hạn chữ số sau dấu phẩy, ví dụ $\\dfrac 38 = 0{,}375$",
"**Số thập phân vô hạn tuần hoàn:** có một chữ số hoặc nhóm chữ số lặp lại mãi (gọi là **chu kì**), ví dụ $\\dfrac 13 = 0{,}333\\dots = 0{,}(3)$; $\\ \\dfrac{5}{6} = 0{,}8(3)$",
"**Kết luận:** mỗi số hữu tỉ được biểu diễn bởi một số thập phân **hữu hạn** hoặc **vô hạn tuần hoàn**",
"**Nhận biết nhanh** (mở rộng): phân số tối giản có mẫu dương mà mẫu không có ước nguyên tố nào khác $2$ và $5$ thì viết được thành số thập phân hữu hạn; còn lại là vô hạn tuần hoàn",
"**Làm tròn theo độ chính xác $d$:** độ chính xác $0{,}5$ thì làm tròn đến hàng đơn vị; $0{,}05$ đến hàng phần mười; $0{,}005$ đến hàng phần trăm",
"**Quy tắc làm tròn:** chữ số đầu tiên bị bỏ đi nhỏ hơn 5 thì giữ nguyên; lớn hơn hoặc bằng 5 thì cộng thêm 1 vào chữ số cuối cùng được giữ lại"
]
},
{
"t": "Bài 6. Số vô tỉ. Căn bậc hai số học",
"l": [
"**Số vô tỉ:** số viết được dưới dạng số thập phân **vô hạn không tuần hoàn**, ví dụ $\\sqrt 2 = 1{,}41421\\dots$, $\\pi = 3{,}14159\\dots$; tập số vô tỉ kí hiệu $\\mathbb I$",
"**Căn bậc hai số học:** của số $a$ không âm là số $x$ **không âm** sao cho $x^2 = a$; kí hiệu $\\sqrt a$",
"**Cách viết:** $\\sqrt a = x$ khi $x \\ge 0$ và $x^2 = a$; ví dụ $\\sqrt{25} = 5$, $\\ \\sqrt 0 = 0$",
"**Lưu ý:** số âm không có căn bậc hai số học; $\\left(\\sqrt a\\right)^2 = a$ với $a \\ge 0$",
"**Máy tính cầm tay:** dùng phím $\\sqrt{\\ }$ để tính gần đúng căn bậc hai số học"
]
},
{
"t": "Bài 7. Tập hợp các số thực",
"l": [
"**Số thực:** số hữu tỉ và số vô tỉ gọi chung là số thực; tập số thực $\\mathbb R = \\mathbb Q \\cup \\mathbb I$",
"**Trục số thực:** mỗi số thực được biểu diễn bởi đúng một điểm trên trục số và ngược lại",
"**Thứ tự:** so sánh hai số thực như so sánh hai số thập phân; $a < b$ thì điểm $a$ ở bên trái điểm $b$",
"**Số đối:** số đối của số thực $a$ là $-a$; các phép toán trên $\\mathbb R$ có tính chất như trên $\\mathbb Q$",
"**Giá trị tuyệt đối:** $|x|$ là khoảng cách từ điểm $x$ đến điểm $0$; $|x| = x$ nếu $x \\ge 0$; $\\ |x| = -x$ nếu $x < 0$",
"**Tính chất:** $|x| \\ge 0$ với mọi $x$; $\\ |x| = |-x|$; $\\ |x| = 0$ chỉ khi $x = 0$"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Căn của số không chính phương** (số tự nhiên) là số vô tỉ, ví dụ $\\sqrt 3, \\sqrt 5$",
"**Phương trình chứa giá trị tuyệt đối:** $|x| = a$ với $a > 0$ thì $x = a$ hoặc $x = -a$; $|x| = 0$ thì $x = 0$; $|x| = a$ với $a < 0$ thì không có $x$",
"**Bình phương:** $x^2 = a$ $(a > 0)$ thì $x = \\sqrt a$ hoặc $x = -\\sqrt a$",
"**So sánh căn:** với $0 \\le a < b$ thì $\\sqrt a < \\sqrt b$",
"**Bất đẳng thức giá trị tuyệt đối** (mở rộng): $|u| + |v| \\ge |u + v|$, dấu bằng khi $u \\cdot v \\ge 0$"
]
}
]
},
"8|0": {
"ten": "Chương I. Đa thức",
"sgk": "Toán 8 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 1. Đơn thức",
"l": [
"**Đơn thức:** biểu thức đại số chỉ gồm một số, hoặc một biến, hoặc một tích giữa các số và các biến, ví dụ $3x^2y$, $-5$, $x$",
"**Đơn thức thu gọn:** chỉ gồm một số (hệ số) nhân với các biến, mỗi biến chỉ xuất hiện **một lần** và có số mũ nguyên dương; gồm **hệ số** và **phần biến**",
"**Bậc của đơn thức** (có hệ số khác 0): tổng số mũ của tất cả các biến; ví dụ $3x^2y^3$ có bậc $5$",
"**Đặc biệt:** số thực khác 0 là đơn thức bậc 0; số 0 là đơn thức không có bậc",
"**Đơn thức đồng dạng:** có hệ số khác 0 và có **cùng phần biến**",
"**Cộng, trừ đơn thức đồng dạng:** cộng (trừ) các hệ số, giữ nguyên phần biến: $5xy^2 - 2xy^2 = 3xy^2$"
]
},
{
"t": "Bài 2. Đa thức",
"l": [
"**Đa thức:** tổng của những đơn thức; mỗi đơn thức là một **hạng tử**; mỗi đơn thức cũng là một đa thức",
"**Thu gọn đa thức:** cộng các hạng tử đồng dạng để không còn hai hạng tử nào đồng dạng",
"**Bậc của đa thức:** bậc của hạng tử có bậc cao nhất trong dạng **thu gọn**; số 0 là đa thức không có bậc",
"**Giá trị của đa thức:** thay giá trị của biến vào đa thức (nên thu gọn trước) rồi thực hiện phép tính"
]
},
{
"t": "Bài 3. Phép cộng và phép trừ đa thức",
"l": [
"**Cộng hai đa thức:** viết tổng, bỏ dấu ngoặc, nhóm các hạng tử đồng dạng rồi thu gọn",
"**Trừ hai đa thức:** $A - B$: bỏ ngoặc của $B$ thì **đổi dấu tất cả** các hạng tử của $B$, rồi thu gọn",
"**Tính chất:** phép cộng đa thức có tính chất giao hoán, kết hợp như phép cộng số"
]
},
{
"t": "Bài 4. Phép nhân đa thức",
"l": [
"**Đơn thức nhân đơn thức:** nhân các hệ số với nhau, nhân các luỹ thừa cùng biến với nhau ($x^m \\cdot x^n = x^{m+n}$)",
"**Đơn thức nhân đa thức:** $A(B + C) = AB + AC$ – nhân đơn thức với **từng** hạng tử của đa thức rồi cộng lại",
"**Đa thức nhân đa thức:** $(A + B)(C + D) = AC + AD + BC + BD$ – nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia",
"**Lưu ý dấu:** nhân với hạng tử mang dấu $-$ thì đổi dấu kết quả; sau cùng thu gọn các hạng tử đồng dạng"
]
},
{
"t": "Bài 5. Phép chia đa thức cho đơn thức",
"l": [
"**Chia đơn thức cho đơn thức:** đơn thức $A$ chia hết cho đơn thức $B \\ne 0$ khi mỗi biến của $B$ đều là biến của $A$ với số mũ **không lớn hơn** số mũ trong $A$",
"**Cách chia:** chia hệ số cho hệ số, chia luỹ thừa từng biến: $x^m : x^n = x^{m-n}$ $(m \\ge n)$; ví dụ $12x^3y^2 : 4xy = 3x^2y$",
"**Chia đa thức cho đơn thức:** đa thức $A$ chia hết cho đơn thức $B$ khi **mọi** hạng tử của $A$ chia hết cho $B$; chia từng hạng tử của $A$ cho $B$ rồi cộng các kết quả"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Tìm hệ số, bậc:** luôn **thu gọn trước** rồi mới đọc hệ số, bậc",
"**Chứng minh biểu thức không phụ thuộc vào biến:** rút gọn đến khi chỉ còn một hằng số",
"**Tìm $x$:** thu gọn hai vế về dạng $ax = b$ rồi tìm $x$",
"**Bài toán diện tích, thể tích:** lập biểu thức (đa thức) theo các kích thước rồi thu gọn"
]
}
]
},
"8|1": {
"ten": "Chương II. Hằng đẳng thức đáng nhớ và ứng dụng",
"sgk": "Toán 8 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 6. Hiệu hai bình phương. Bình phương của một tổng hay một hiệu",
"l": [
"**Hằng đẳng thức:** đẳng thức mà hai vế luôn nhận cùng một giá trị với mọi giá trị của các biến",
"**Hiệu hai bình phương:** $A^2 - B^2 = (A - B)(A + B)$",
"**Bình phương của một tổng:** $(A + B)^2 = A^2 + 2AB + B^2$",
"**Bình phương của một hiệu:** $(A - B)^2 = A^2 - 2AB + B^2$",
"**Lưu ý:** $(A - B)^2 = (B - A)^2$; $\\ (A + B)^2 \\ne A^2 + B^2$ (đừng quên $2AB$)"
]
},
{
"t": "Bài 7. Lập phương của một tổng. Lập phương của một hiệu",
"l": [
"**Lập phương của một tổng:** $(A + B)^3 = A^3 + 3A^2B + 3AB^2 + B^3$",
"**Lập phương của một hiệu:** $(A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3$",
"**Mẹo nhớ hệ số:** $1;\\ 3;\\ 3;\\ 1$; với hiệu thì dấu đan xen $+, -, +, -$"
]
},
{
"t": "Bài 8. Tổng và hiệu hai lập phương",
"l": [
"**Tổng hai lập phương:** $A^3 + B^3 = (A + B)(A^2 - AB + B^2)$",
"**Hiệu hai lập phương:** $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$",
"**Phân biệt:** $A^2 - AB + B^2$ gọi là “bình phương thiếu của hiệu”, $A^2 + AB + B^2$ là “bình phương thiếu của tổng”"
]
},
{
"t": "Bài 9. Phân tích đa thức thành nhân tử",
"l": [
"**Phân tích thành nhân tử:** biến đổi đa thức thành một **tích** của những đa thức",
"**Cách 1 – Đặt nhân tử chung:** $AB + AC = A(B + C)$; có khi phải đổi dấu để xuất hiện nhân tử chung: $A - B = -(B - A)$",
"**Cách 2 – Dùng hằng đẳng thức:** đưa về dạng $A^2 \\pm 2AB + B^2$, $A^2 - B^2$, $A^3 \\pm B^3$, …",
"**Cách 3 – Nhóm hạng tử:** nhóm hợp lí để mỗi nhóm có nhân tử chung (hoặc là hằng đẳng thức), rồi đặt nhân tử chung cho cả biểu thức",
"**Phối hợp:** thường đặt nhân tử chung trước, sau đó dùng hằng đẳng thức hoặc nhóm"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Tìm $x$ bằng phân tích nhân tử:** $A \\cdot B = 0$ khi $A = 0$ hoặc $B = 0$",
"**Biến đổi tổng bình phương:** $x^2 + y^2 = (x + y)^2 - 2xy$; $\\ x^3 + y^3 = (x + y)^3 - 3xy(x + y)$",
"**Giá trị nhỏ nhất:** thêm bớt đưa $x^2 + bx + c$ về $(x + m)^2 + k \\ge k$; dấu bằng khi $x = -m$",
"**Tính nhanh:** $99^2 = (100 - 1)^2$; $\\ 51 \\cdot 49 = 50^2 - 1^2$"
]
}
]
},
"9|0": {
"ten": "Chương I. Phương trình và hệ hai phương trình bậc nhất hai ẩn",
"sgk": "Toán 9 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 1. Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn",
"l": [
"**Phương trình bậc nhất hai ẩn:** $ax + by = c$, trong đó $a, b, c$ là các số đã biết, $a$ và $b$ **không đồng thời bằng 0**",
"**Nghiệm:** cặp số $(x_0; y_0)$ thoả mãn $a x_0 + b y_0 = c$",
"**Số nghiệm:** phương trình bậc nhất hai ẩn luôn có **vô số nghiệm**; tập nghiệm được biểu diễn bởi đường thẳng $ax + by = c$",
"**Đặc biệt:** $a = 0$, $b \\ne 0$: đường thẳng $y = \\dfrac cb$ song song hoặc trùng $Ox$; $\\ b = 0$, $a \\ne 0$: đường thẳng $x = \\dfrac ca$ song song hoặc trùng $Oy$",
"**Hệ hai phương trình bậc nhất hai ẩn:** $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$; nghiệm của hệ là nghiệm **chung** của cả hai phương trình",
"**Giải hệ:** là tìm tất cả các nghiệm (tìm tập nghiệm) của hệ"
]
},
{
"t": "Bài 2. Giải hệ hai phương trình bậc nhất hai ẩn",
"l": [
"**Phương pháp thế:** từ một phương trình, biểu diễn một ẩn theo ẩn kia; thế vào phương trình còn lại được phương trình một ẩn; giải rồi suy ra ẩn kia",
"**Phương pháp cộng đại số:** nhân hai vế mỗi phương trình với số thích hợp (nếu cần) để hệ số của một ẩn **bằng nhau hoặc đối nhau**; cộng (hoặc trừ) từng vế để mất ẩn đó; giải rồi suy ra ẩn kia",
"**Số nghiệm của hệ:** có thể có **một nghiệm duy nhất**, **vô nghiệm** hoặc **vô số nghiệm** (khi ra $0x = c$ với $c \\ne 0$ thì vô nghiệm; ra $0x = 0$ thì vô số nghiệm)",
"**Minh hoạ hình học:** nghiệm của hệ là toạ độ giao điểm của hai đường thẳng; hai đường thẳng song song thì hệ vô nghiệm, trùng nhau thì vô số nghiệm",
"**Máy tính cầm tay:** dùng chức năng giải hệ phương trình bậc nhất hai ẩn để kiểm tra kết quả"
]
},
{
"t": "Bài 3. Giải bài toán bằng cách lập hệ phương trình",
"l": [
"**Bước 1 – Lập hệ:** chọn hai ẩn, ghi đơn vị và điều kiện thích hợp; biểu diễn các đại lượng chưa biết theo ẩn; lập hai phương trình biểu thị quan hệ giữa các đại lượng",
"**Bước 2 – Giải hệ** phương trình vừa lập",
"**Bước 3 – Trả lời:** kiểm tra nghiệm có thoả mãn điều kiện của ẩn không, rồi kết luận",
"**Dạng thường gặp:** tìm số; chuyển động; năng suất, làm chung làm riêng; phần trăm, giá tiền; hình học"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Số có hai chữ số:** $\\overline{xy} = 10x + y$ $(1 \\le x \\le 9,\\ 0 \\le y \\le 9)$",
"**Chuyển động:** quãng đường $=$ vận tốc $\\cdot$ thời gian; xuôi dòng $v + v_{\\text{nước}}$, ngược dòng $v - v_{\\text{nước}}$",
"**Làm chung, làm riêng:** làm xong trong $x$ giờ thì 1 giờ làm được $\\dfrac 1x$ công việc",
"**Đường thẳng đi qua hai điểm:** thay toạ độ hai điểm vào $y = ax + b$ được hệ hai phương trình ẩn $a, b$",
"**Mẹo:** đặt ẩn phụ $u = \\dfrac 1x$, $v = \\dfrac 1y$ để đưa hệ chứa ẩn ở mẫu về hệ bậc nhất"
]
}
]
},
"9|1": {
"ten": "Chương II. Phương trình và bất phương trình bậc nhất một ẩn",
"sgk": "Toán 9 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 4. Phương trình quy về phương trình bậc nhất một ẩn",
"l": [
"**Phương trình bậc nhất một ẩn:** $ax + b = 0$ $(a \\ne 0)$ có nghiệm duy nhất $x = -\\dfrac ba$",
"**Phương trình tích:** $(ax + b)(cx + d) = 0$; giải lần lượt $ax + b = 0$ và $cx + d = 0$; nghiệm là tất cả các nghiệm tìm được",
"**Đưa về phương trình tích:** chuyển hết sang một vế, phân tích vế đó thành nhân tử",
"**Phương trình chứa ẩn ở mẫu – Bước 1:** tìm **điều kiện xác định** (mọi mẫu khác 0)",
"**Bước 2:** quy đồng mẫu hai vế rồi khử mẫu",
"**Bước 3:** giải phương trình vừa nhận được",
"**Bước 4 – Kết luận:** chỉ nhận các giá trị **thoả mãn điều kiện xác định**"
]
},
{
"t": "Bài 5. Bất đẳng thức và tính chất",
"l": [
"**Bất đẳng thức:** hệ thức dạng $a > b$, $a < b$, $a \\ge b$, $a \\le b$; $a$ là vế trái, $b$ là vế phải",
"**Tính chất bắc cầu:** nếu $a < b$ và $b < c$ thì $a < c$",
"**Liên hệ với phép cộng:** nếu $a < b$ thì $a + c < b + c$ (cộng cùng một số vào hai vế thì **giữ chiều**)",
"**Liên hệ với phép nhân – số dương:** nếu $a < b$ và $c > 0$ thì $ac < bc$ (**giữ chiều**)",
"**Liên hệ với phép nhân – số âm:** nếu $a < b$ và $c < 0$ thì $ac > bc$ (**đổi chiều**)",
"**Chứng minh $A \\ge B$:** thường xét hiệu $A - B$ rồi chỉ ra hiệu đó không âm (ví dụ $A - B = (\\dots)^2 \\ge 0$)"
]
},
{
"t": "Bài 6. Bất phương trình bậc nhất một ẩn",
"l": [
"**Bất phương trình bậc nhất một ẩn:** dạng $ax + b < 0$ (hoặc $ax + b > 0$, $ax + b \\le 0$, $ax + b \\ge 0$) với $a \\ne 0$",
"**Nghiệm:** số $x_0$ làm cho bất đẳng thức đúng khi thay $x = x_0$",
"**Quy tắc chuyển vế:** chuyển một hạng tử sang vế kia thì **đổi dấu** hạng tử đó",
"**Quy tắc nhân (chia):** nhân hoặc chia hai vế cho số **dương** thì giữ chiều; cho số **âm** thì **đổi chiều**",
"**Giải $ax + b < 0$:** $ax < -b$; nếu $a > 0$ thì $x < -\\dfrac ba$; nếu $a < 0$ thì $x > -\\dfrac ba$"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Lập phương trình:** chọn ẩn và điều kiện; biểu diễn các đại lượng theo ẩn; lập phương trình, giải; đối chiếu điều kiện rồi trả lời",
"**Bài toán “ít nhất”, “nhiều nhất”, “không vượt quá”:** lập bất phương trình rồi chọn số nguyên thích hợp",
"**Điểm trung bình:** tổng điểm $:$ số bài; muốn trung bình từ $m$ trở lên thì tổng $\\ge m \\cdot$ số bài",
"**Phần trăm:** tăng $p\\%$ thì nhân với $(1 + p\\%)$; giảm $p\\%$ thì nhân với $(1 - p\\%)$"
]
}
]
},
"9|2": {
"ten": "Chương III. Căn bậc hai và căn bậc ba",
"sgk": "Toán 9 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 7. Căn bậc hai và căn thức bậc hai",
"l": [
"**Căn bậc hai:** căn bậc hai của số $a$ không âm là số $x$ sao cho $x^2 = a$",
"**Số căn bậc hai:** số dương $a$ có đúng hai căn bậc hai là $\\sqrt a$ và $-\\sqrt a$; số $0$ có một căn bậc hai là $0$; số âm không có căn bậc hai",
"**Căn bậc hai số học** của $a \\ge 0$ là $\\sqrt a$ (số không âm)",
"**Tính chất:** $\\sqrt{A^2} = |A|$ với mọi biểu thức $A$",
"**Căn thức bậc hai:** $\\sqrt A$ với $A$ là biểu thức đại số (biểu thức lấy căn); $\\sqrt A$ **xác định** (có nghĩa) khi $A \\ge 0$",
"**So sánh:** với $0 \\le a < b$ thì $\\sqrt a < \\sqrt b$"
]
},
{
"t": "Bài 8. Khai căn bậc hai với phép nhân và phép chia",
"l": [
"**Căn của một tích:** $\\sqrt{AB} = \\sqrt A \\cdot \\sqrt B$ $(A \\ge 0,\\ B \\ge 0)$",
"**Căn của một thương:** $\\sqrt{\\dfrac AB} = \\dfrac{\\sqrt A}{\\sqrt B}$ $(A \\ge 0,\\ B > 0)$",
"**Áp dụng hai chiều:** khai phương từng thừa số rồi nhân; hoặc nhân các căn rồi khai phương kết quả"
]
},
{
"t": "Bài 9. Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai",
"l": [
"**Đưa thừa số ra ngoài dấu căn:** $\\sqrt{A^2B} = |A|\\sqrt B$ $(B \\ge 0)$",
"**Đưa thừa số vào trong dấu căn:** $A\\sqrt B = \\sqrt{A^2B}$ nếu $A \\ge 0$, $B \\ge 0$; $\\ A\\sqrt B = -\\sqrt{A^2B}$ nếu $A < 0$, $B \\ge 0$",
"**Trục căn thức ở mẫu (một căn):** $\\dfrac{A}{\\sqrt B} = \\dfrac{A\\sqrt B}{B}$ $(B > 0)$",
"**Trục căn thức ở mẫu (biểu thức liên hợp):** $\\dfrac{A}{\\sqrt B + C} = \\dfrac{A(\\sqrt B - C)}{B - C^2}$; $\\ \\dfrac{A}{\\sqrt B - C} = \\dfrac{A(\\sqrt B + C)}{B - C^2}$ $(B \\ge 0,\\ B \\ne C^2)$",
"**Hai căn:** $\\dfrac{A}{\\sqrt B + \\sqrt C} = \\dfrac{A(\\sqrt B - \\sqrt C)}{B - C}$ $(B, C \\ge 0,\\ B \\ne C)$",
"**Rút gọn biểu thức chứa căn:** tìm điều kiện xác định; phối hợp đưa thừa số ra ngoài, trục căn, quy đồng, hằng đẳng thức; thu gọn"
]
},
{
"t": "Bài 10. Căn bậc ba và căn thức bậc ba",
"l": [
"**Căn bậc ba:** căn bậc ba của số thực $a$ là số $x$ sao cho $x^3 = a$; kí hiệu $\\sqrt[3]{a}$",
"**Duy nhất:** mỗi số thực đều có **đúng một** căn bậc ba (số âm cũng có căn bậc ba, là số âm)",
"**Tính chất:** $\\left(\\sqrt[3]{a}\\right)^3 = \\sqrt[3]{a^3} = a$; với $a < b$ thì $\\sqrt[3]{a} < \\sqrt[3]{b}$",
"**Căn thức bậc ba:** $\\sqrt[3]{A}$ với $A$ là biểu thức đại số; $\\sqrt[3]{A}$ xác định với **mọi** giá trị làm $A$ xác định"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Hằng đẳng thức với căn:** $m + n \\pm 2\\sqrt{mn} = \\left(\\sqrt m \\pm \\sqrt n\\right)^2$ $(m, n \\ge 0)$, nên $\\sqrt{m + n - 2\\sqrt{mn}} = \\left|\\sqrt m - \\sqrt n\\right|$",
"**Với $x \\ge 0$:** $x = \\left(\\sqrt x\\right)^2$; $\\ x - 1 = \\left(\\sqrt x - 1\\right)\\left(\\sqrt x + 1\\right)$; $\\ x\\sqrt x - 1 = \\left(\\sqrt x - 1\\right)(x + \\sqrt x + 1)$",
"**Giải $\\sqrt A = B$:** cần $B \\ge 0$, khi đó $A = B^2$",
"**Biểu thức có dạng $\\dfrac{1}{\\sqrt x + a}$:** lớn nhất khi $\\sqrt x$ nhỏ nhất (thường tại $x = 0$)",
"**Thể tích hình lập phương** cạnh $a$: $V = a^3$, nên $a = \\sqrt[3]{V}$"
]
}
]
},
"10|0": {
"ten": "Chương I. Mệnh đề và tập hợp",
"sgk": "Toán 10 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 1. Mệnh đề",
"l": [
"**Mệnh đề:** câu khẳng định có tính **đúng hoặc sai** (không thể vừa đúng vừa sai); câu hỏi, câu cảm thán, câu cầu khiến không là mệnh đề",
"**Mệnh đề chứa biến:** câu chứa biến, chưa khẳng định được đúng sai; thay biến bằng giá trị cụ thể thì được mệnh đề, ví dụ $P(n)$: “$n$ chia hết cho 3”",
"**Mệnh đề phủ định:** của $P$ kí hiệu $\\overline P$; $P$ đúng thì $\\overline P$ sai và ngược lại",
"**Mệnh đề kéo theo** $P \\Rightarrow Q$ (“nếu $P$ thì $Q$”): chỉ **sai** khi $P$ đúng và $Q$ sai. Khi $P \\Rightarrow Q$ đúng: $P$ là **điều kiện đủ** để có $Q$, $Q$ là **điều kiện cần** để có $P$",
"**Mệnh đề đảo** của $P \\Rightarrow Q$ là $Q \\Rightarrow P$ (mệnh đề đảo của một mệnh đề đúng chưa chắc đúng)",
"**Mệnh đề tương đương** $P \\Leftrightarrow Q$: đúng khi cả $P \\Rightarrow Q$ và $Q \\Rightarrow P$ đều đúng; đọc “$P$ khi và chỉ khi $Q$”, “$P$ là điều kiện cần và đủ để có $Q$”",
"**Kí hiệu $\\forall$, $\\exists$:** “$\\forall x \\in X, P(x)$” – với mọi $x$; “$\\exists x \\in X, P(x)$” – tồn tại (có ít nhất một) $x$",
"**Phủ định:** của “$\\forall x \\in X, P(x)$” là “$\\exists x \\in X, \\overline{P(x)}$”; của “$\\exists x \\in X, P(x)$” là “$\\forall x \\in X, \\overline{P(x)}$”"
]
},
{
"t": "Bài 2. Tập hợp và các phép toán trên tập hợp",
"l": [
"**Tập con:** $A \\subset B$ khi mọi phần tử của $A$ đều thuộc $B$; quy ước $\\varnothing \\subset A$ và $A \\subset A$ với mọi tập $A$",
"**Hai tập bằng nhau:** $A = B$ khi $A \\subset B$ và $B \\subset A$",
"**Tập rỗng** $\\varnothing$: tập không có phần tử nào",
"**Giao:** $A \\cap B = \\{x \\mid x \\in A \\text{ và } x \\in B\\}$",
"**Hợp:** $A \\cup B = \\{x \\mid x \\in A \\text{ hoặc } x \\in B\\}$",
"**Hiệu:** $A \\setminus B = \\{x \\mid x \\in A \\text{ và } x \\notin B\\}$",
"**Phần bù:** nếu $A \\subset E$ thì $C_E A = E \\setminus A$; với $A \\subset \\mathbb R$: $C_{\\mathbb R} A = \\mathbb R \\setminus A$",
"**Các tập con của $\\mathbb R$:** khoảng $(a; b)$, đoạn $[a; b]$, nửa khoảng $[a; b)$, $(a; b]$, $(-\\infty; a)$, $[a; +\\infty)$, …; quan hệ $\\mathbb N^* \\subset \\mathbb N \\subset \\mathbb Z \\subset \\mathbb Q \\subset \\mathbb R$"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Số tập con:** tập có $n$ phần tử có $2^n$ tập con (kể cả $\\varnothing$ và chính nó)",
"**Đếm phần tử:** $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$ (biểu đồ Ven)",
"**Giao, hợp các khoảng:** biểu diễn trên trục số rồi đọc kết quả; chú ý đầu mút lấy (ngoặc vuông) hay không lấy (ngoặc tròn)",
"**Điều kiện chứa:** $[m; m + k] \\subset [a; b] \\Leftrightarrow a \\le m$ và $m + k \\le b$; $\\ A \\cap B = \\varnothing$ khi hai khoảng không có điểm chung"
]
}
]
},
"10|1": {
"ten": "Chương II. Bất phương trình và hệ bất phương trình bậc nhất hai ẩn",
"sgk": "Toán 10 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 3. Bất phương trình bậc nhất hai ẩn",
"l": [
"**Bất phương trình bậc nhất hai ẩn:** $ax + by < c$ (hoặc $>$, $\\le$, $\\ge$), trong đó $a, b$ **không đồng thời bằng 0**",
"**Nghiệm:** cặp số $(x_0; y_0)$ thoả mãn $a x_0 + b y_0 < c$; bất phương trình bậc nhất hai ẩn luôn có vô số nghiệm",
"**Miền nghiệm:** tập các điểm $(x; y)$ là nghiệm, là một **nửa mặt phẳng** có bờ là đường thẳng $d: ax + by = c$",
"**Cách biểu diễn – Bước 1:** vẽ đường thẳng $d: ax + by = c$",
"**Bước 2:** lấy một điểm $M(x_0; y_0)$ không thuộc $d$ (thường lấy $O(0; 0)$ nếu $c \\ne 0$), tính $a x_0 + b y_0$",
"**Bước 3:** nếu $a x_0 + b y_0 < c$ thì nửa mặt phẳng chứa $M$ là miền nghiệm; ngược lại là nửa mặt phẳng **không** chứa $M$",
"**Bờ:** bất phương trình $<$, $>$ thì **bỏ** đường thẳng $d$; bất phương trình $\\le$, $\\ge$ thì miền nghiệm **gồm cả** $d$"
]
},
{
"t": "Bài 4. Hệ bất phương trình bậc nhất hai ẩn",
"l": [
"**Hệ bất phương trình bậc nhất hai ẩn:** gồm một số bất phương trình bậc nhất hai ẩn; nghiệm của hệ là nghiệm **chung** của tất cả các bất phương trình",
"**Miền nghiệm của hệ:** giao các miền nghiệm của từng bất phương trình (thường gạch bỏ phần **không** thuộc miền nghiệm, phần còn lại là miền nghiệm)",
"**Giá trị lớn nhất, nhỏ nhất của $F = ax + by$** trên miền nghiệm là đa giác: đạt được tại một trong các **đỉnh** của đa giác",
"**Các bước:** xác định miền nghiệm; tìm toạ độ các đỉnh; tính $F$ tại các đỉnh; so sánh để kết luận"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Bài toán thực tế (lợi nhuận, chi phí):** gọi ẩn (số sản phẩm, số giờ…) kèm điều kiện $x \\ge 0$, $y \\ge 0$; lập hệ ràng buộc; lập hàm $F$; tính tại các đỉnh",
"**Toạ độ đỉnh** là giao điểm hai đường bờ: giải hệ hai phương trình bậc nhất tương ứng",
"**Kiểm tra điểm thuộc miền nghiệm:** thay toạ độ điểm vào **tất cả** các bất phương trình của hệ",
"**Đọc miền nghiệm từ hình:** bờ nét đứt là không lấy bờ (dấu $<$, $>$), nét liền là lấy bờ"
]
}
]
},
"10|2": {
"ten": "Chương III. Hệ thức lượng trong tam giác",
"sgk": "Toán 10 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 5. Giá trị lượng giác của một góc từ 0° đến 180°",
"l": [
"**Định nghĩa:** với góc $\\alpha$ $(0^\\circ \\le \\alpha \\le 180^\\circ)$, lấy điểm $M(x_0; y_0)$ trên nửa đường tròn đơn vị sao cho $\\widehat{xOM} = \\alpha$. Khi đó $\\sin\\alpha = y_0$, $\\cos\\alpha = x_0$",
"**Tang, côtang:** $\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}$ $(\\alpha \\ne 90^\\circ)$; $\\ \\cot\\alpha = \\dfrac{\\cos\\alpha}{\\sin\\alpha}$ $(\\alpha \\ne 0^\\circ,\\ \\alpha \\ne 180^\\circ)$",
"**Dấu:** $\\sin\\alpha \\ge 0$ với mọi $\\alpha$; góc tù $(90^\\circ < \\alpha < 180^\\circ)$ thì $\\cos\\alpha < 0$, $\\tan\\alpha < 0$, $\\cot\\alpha < 0$",
"**Hai góc bù nhau:** $\\sin(180^\\circ - \\alpha) = \\sin\\alpha$; $\\ \\cos(180^\\circ - \\alpha) = -\\cos\\alpha$; $\\ \\tan(180^\\circ - \\alpha) = -\\tan\\alpha$; $\\ \\cot(180^\\circ - \\alpha) = -\\cot\\alpha$",
"**Hai góc phụ nhau:** $\\sin(90^\\circ - \\alpha) = \\cos\\alpha$; $\\ \\cos(90^\\circ - \\alpha) = \\sin\\alpha$; $\\ \\tan(90^\\circ - \\alpha) = \\cot\\alpha$",
"**Giá trị đặc biệt:** $\\sin 30^\\circ = \\dfrac12$, $\\sin 45^\\circ = \\dfrac{\\sqrt2}{2}$, $\\sin 60^\\circ = \\dfrac{\\sqrt3}{2}$, $\\sin 90^\\circ = 1$; $\\ \\cos 120^\\circ = -\\dfrac12$, $\\cos 135^\\circ = -\\dfrac{\\sqrt2}{2}$, $\\cos 150^\\circ = -\\dfrac{\\sqrt3}{2}$, $\\cos 180^\\circ = -1$",
"**Hệ thức cơ bản:** $\\sin^2\\alpha + \\cos^2\\alpha = 1$; $\\ 1 + \\tan^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$ $(\\alpha \\ne 90^\\circ)$; $\\ \\tan\\alpha \\cdot \\cot\\alpha = 1$"
]
},
{
"t": "Bài 6. Hệ thức lượng trong tam giác",
"l": [
"**Kí hiệu:** tam giác $ABC$ có $a = BC$, $b = CA$, $c = AB$; $R$ bán kính đường tròn ngoại tiếp, $r$ bán kính đường tròn nội tiếp, $p = \\dfrac{a + b + c}{2}$ nửa chu vi, $S$ diện tích",
"**Định lí côsin:** $a^2 = b^2 + c^2 - 2bc\\cos A$; $\\ b^2 = c^2 + a^2 - 2ca\\cos B$; $\\ c^2 = a^2 + b^2 - 2ab\\cos C$",
"**Hệ quả:** $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}$ (tương tự cho $\\cos B$, $\\cos C$); $A$ tù khi $b^2 + c^2 < a^2$",
"**Định lí sin:** $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C} = 2R$",
"**Diện tích:** $S = \\dfrac12 bc\\sin A = \\dfrac12 ca\\sin B = \\dfrac12 ab\\sin C$",
"**Công thức Heron:** $S = \\sqrt{p(p - a)(p - b)(p - c)}$",
"**Liên hệ $R$, $r$:** $S = \\dfrac{abc}{4R}$; $\\ S = pr$",
"**Giải tam giác:** tìm các cạnh, góc còn lại khi biết ba yếu tố (c.g.c dùng định lí côsin; g.c.g dùng định lí sin; c.c.c dùng hệ quả côsin); tổng ba góc bằng $180^\\circ$"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Độ dài trung tuyến** (mở rộng): $m_a^2 = \\dfrac{2b^2 + 2c^2 - a^2}{4}$",
"**Đo khoảng cách không tới được:** dựng tam giác chứa đoạn cần đo, đo các góc và một cạnh rồi dùng định lí sin hoặc côsin",
"**Tính $R$ nhanh:** $R = \\dfrac{a}{2\\sin A}$; tính $r$: $r = \\dfrac Sp$",
"**Từ $\\sin$ tìm $\\cos$:** $\\cos\\alpha = \\pm\\sqrt{1 - \\sin^2\\alpha}$ – chọn dấu theo góc nhọn ($+$) hay góc tù ($-$)"
]
}
]
},
"10|3": {
"ten": "Chương IV. Vectơ",
"sgk": "Toán 10 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 7. Các khái niệm mở đầu",
"l": [
"**Vectơ:** đoạn thẳng có hướng; $\\overrightarrow{AB}$ có điểm đầu $A$, điểm cuối $B$; độ dài $|\\overrightarrow{AB}| = AB$",
"**Giá của vectơ:** đường thẳng đi qua điểm đầu và điểm cuối",
"**Cùng phương:** hai vectơ có giá song song hoặc trùng nhau; hai vectơ cùng phương thì **cùng hướng** hoặc **ngược hướng**",
"**Hai vectơ bằng nhau:** cùng hướng và cùng độ dài; với hình bình hành $ABCD$: $\\overrightarrow{AB} = \\overrightarrow{DC}$",
"**Vectơ – không** $\\vec 0$: điểm đầu trùng điểm cuối ($\\overrightarrow{AA}$), độ dài bằng 0, cùng phương, cùng hướng với mọi vectơ",
"**Ba điểm thẳng hàng:** $A, B, C$ thẳng hàng khi và chỉ khi $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ cùng phương"
]
},
{
"t": "Bài 8. Tổng và hiệu của hai vectơ",
"l": [
"**Quy tắc ba điểm:** $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$ (với mọi điểm $A, B, C$)",
"**Quy tắc hình bình hành:** $ABCD$ là hình bình hành thì $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$",
"**Tính chất phép cộng:** giao hoán $\\vec a + \\vec b = \\vec b + \\vec a$; kết hợp; $\\vec a + \\vec 0 = \\vec a$",
"**Vectơ đối:** của $\\vec a$ là $-\\vec a$ (cùng độ dài, ngược hướng); $\\ -\\overrightarrow{AB} = \\overrightarrow{BA}$; $\\ \\vec a + (-\\vec a) = \\vec 0$",
"**Hiệu hai vectơ:** $\\vec a - \\vec b = \\vec a + (-\\vec b)$; quy tắc hiệu: $\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$",
"**Trung điểm:** $I$ là trung điểm của $AB$ khi và chỉ khi $\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec 0$",
"**Trọng tâm:** $G$ là trọng tâm tam giác $ABC$ khi và chỉ khi $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec 0$"
]
},
{
"t": "Bài 9. Tích của một vectơ với một số",
"l": [
"**Định nghĩa:** $k\\vec a$ $(k \\ne 0, \\vec a \\ne \\vec 0)$ cùng hướng với $\\vec a$ nếu $k > 0$, ngược hướng nếu $k < 0$, độ dài $|k\\vec a| = |k| \\cdot |\\vec a|$; quy ước $0\\vec a = \\vec 0$, $k\\vec 0 = \\vec 0$",
"**Tính chất:** $k(\\vec a + \\vec b) = k\\vec a + k\\vec b$; $\\ (h + k)\\vec a = h\\vec a + k\\vec a$; $\\ h(k\\vec a) = (hk)\\vec a$; $\\ 1\\vec a = \\vec a$",
"**Điều kiện cùng phương:** $\\vec b$ cùng phương với $\\vec a \\ne \\vec 0$ khi và chỉ khi có số $k$ để $\\vec b = k\\vec a$",
"**Thẳng hàng:** $A, B, C$ phân biệt thẳng hàng khi và chỉ khi có $k \\ne 0$ để $\\overrightarrow{AB} = k\\overrightarrow{AC}$",
"**Trung điểm (với điểm $M$ bất kì):** $\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$",
"**Trọng tâm (với điểm $M$ bất kì):** $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$",
"**Phân tích vectơ:** cho $\\vec a, \\vec b$ không cùng phương; mọi vectơ $\\vec x$ đều viết được **duy nhất** dạng $\\vec x = h\\vec a + k\\vec b$"
]
},
{
"t": "Bài 10. Vectơ trong mặt phẳng toạ độ",
"l": [
"**Toạ độ vectơ:** $\\vec u = (x; y) \\Leftrightarrow \\vec u = x\\vec i + y\\vec j$ ($\\vec i, \\vec j$ là vectơ đơn vị trên $Ox$, $Oy$)",
"**Toạ độ điểm:** $M(x; y) \\Leftrightarrow \\overrightarrow{OM} = x\\vec i + y\\vec j$",
"**Toạ độ $\\overrightarrow{AB}$:** $\\overrightarrow{AB} = (x_B - x_A;\\ y_B - y_A)$; độ dài $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$",
"**Phép toán:** $\\vec u \\pm \\vec v = (x \\pm x'; y \\pm y')$; $\\ k\\vec u = (kx; ky)$; $\\ \\vec u = \\vec v \\Leftrightarrow x = x'$ và $y = y'$",
"**Cùng phương:** $\\vec u = (x; y)$, $\\vec v = (x'; y')$ với $\\vec v \\ne \\vec 0$ cùng phương khi và chỉ khi $xy' - x'y = 0$",
"**Trung điểm $I$ của $AB$:** $x_I = \\dfrac{x_A + x_B}{2}$, $\\ y_I = \\dfrac{y_A + y_B}{2}$",
"**Trọng tâm $G$ của tam giác $ABC$:** $x_G = \\dfrac{x_A + x_B + x_C}{3}$, $\\ y_G = \\dfrac{y_A + y_B + y_C}{3}$"
]
},
{
"t": "Bài 11. Tích vô hướng của hai vectơ",
"l": [
"**Góc giữa hai vectơ** $(\\vec a, \\vec b)$: vẽ $\\overrightarrow{OA} = \\vec a$, $\\overrightarrow{OB} = \\vec b$, góc là $\\widehat{AOB}$, từ $0^\\circ$ đến $180^\\circ$",
"**Tích vô hướng:** $\\vec a \\cdot \\vec b = |\\vec a| \\cdot |\\vec b| \\cdot \\cos(\\vec a, \\vec b)$",
"**Vuông góc:** $\\vec a \\perp \\vec b \\Leftrightarrow \\vec a \\cdot \\vec b = 0$; bình phương vô hướng $\\vec a^{\\,2} = |\\vec a|^2$",
"**Biểu thức toạ độ:** $\\vec a = (x; y)$, $\\vec b = (x'; y')$ thì $\\vec a \\cdot \\vec b = xx' + yy'$",
"**Ứng dụng:** $|\\vec a| = \\sqrt{x^2 + y^2}$; $\\ \\cos(\\vec a, \\vec b) = \\dfrac{xx' + yy'}{\\sqrt{x^2 + y^2} \\cdot \\sqrt{x'^2 + y'^2}}$ $(\\vec a, \\vec b \\ne \\vec 0)$",
"**Tính chất:** giao hoán $\\vec a \\cdot \\vec b = \\vec b \\cdot \\vec a$; phân phối $\\vec a(\\vec b + \\vec c) = \\vec a \\cdot \\vec b + \\vec a \\cdot \\vec c$; $(k\\vec a) \\cdot \\vec b = k(\\vec a \\cdot \\vec b)$",
"**Công của lực:** $A = \\vec F \\cdot \\overrightarrow{AB}$"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Hình bình hành $ABCD$** $\\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{DC}$; tìm đỉnh $D$: $x_D = x_A + x_C - x_B$, $y_D = y_A + y_C - y_B$",
"**Tính độ dài tổng:** $|\\vec a + \\vec b|^2 = |\\vec a|^2 + 2\\vec a \\cdot \\vec b + |\\vec b|^2$",
"**Chèn điểm:** viết $\\overrightarrow{AB} = \\overrightarrow{AM} + \\overrightarrow{MB}$ để biến đổi, chứng minh đẳng thức vectơ",
"**Điểm $M$ chia đoạn $AB$:** $\\overrightarrow{MA} = k\\overrightarrow{MB}$ $(k \\ne 1)$ thì $\\overrightarrow{OM} = \\dfrac{\\overrightarrow{OA} - k\\overrightarrow{OB}}{1 - k}$"
]
}
]
},
"11|0": {
"ten": "Chương I. Hàm số lượng giác và phương trình lượng giác",
"sgk": "Toán 11 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 1. Giá trị lượng giác của góc lượng giác",
"l": [
"**Góc lượng giác** $(Ou, Ov)$: tia $Om$ quay quanh $O$ từ $Ou$ đến $Ov$; chiều dương ngược chiều kim đồng hồ. Số đo: $\\text{sđ}(Ou, Ov) = \\alpha + k360^\\circ$ hoặc $\\alpha + k2\\pi$ $(k \\in \\mathbb Z)$",
"**Radian:** $\\pi \\text{ rad} = 180^\\circ$; $\\ 1 \\text{ rad} = \\left(\\dfrac{180}{\\pi}\\right)^\\circ$; $\\ a^\\circ = \\dfrac{a\\pi}{180}$ rad",
"**Độ dài cung:** cung tròn bán kính $R$ có số đo $\\alpha$ rad thì dài $l = R\\alpha$",
"**Đường tròn lượng giác:** tâm $O$, bán kính 1, gốc $A(1; 0)$. Điểm $M(x; y)$ biểu diễn góc $\\alpha$: $\\cos\\alpha = x$, $\\sin\\alpha = y$, $\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}$, $\\cot\\alpha = \\dfrac{\\cos\\alpha}{\\sin\\alpha}$",
"**Giới hạn giá trị:** $-1 \\le \\sin\\alpha \\le 1$, $-1 \\le \\cos\\alpha \\le 1$; $\\sin(\\alpha + k2\\pi) = \\sin\\alpha$, $\\cos(\\alpha + k2\\pi) = \\cos\\alpha$, $\\tan(\\alpha + k\\pi) = \\tan\\alpha$",
"**Dấu theo góc phần tư:** I: tất cả dương; II: chỉ $\\sin$ dương; III: chỉ $\\tan$, $\\cot$ dương; IV: chỉ $\\cos$ dương",
"**Hệ thức cơ bản:** $\\sin^2\\alpha + \\cos^2\\alpha = 1$; $\\ 1 + \\tan^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$; $\\ 1 + \\cot^2\\alpha = \\dfrac{1}{\\sin^2\\alpha}$; $\\ \\tan\\alpha \\cdot \\cot\\alpha = 1$",
"**Góc đối:** $\\cos(-\\alpha) = \\cos\\alpha$, $\\sin(-\\alpha) = -\\sin\\alpha$, $\\tan(-\\alpha) = -\\tan\\alpha$",
"**Góc bù:** $\\sin(\\pi - \\alpha) = \\sin\\alpha$, $\\cos(\\pi - \\alpha) = -\\cos\\alpha$, $\\tan(\\pi - \\alpha) = -\\tan\\alpha$",
"**Góc phụ:** $\\sin\\left(\\dfrac\\pi2 - \\alpha\\right) = \\cos\\alpha$, $\\cos\\left(\\dfrac\\pi2 - \\alpha\\right) = \\sin\\alpha$, $\\tan\\left(\\dfrac\\pi2 - \\alpha\\right) = \\cot\\alpha$",
"**Hơn kém $\\pi$:** $\\sin(\\pi + \\alpha) = -\\sin\\alpha$, $\\cos(\\pi + \\alpha) = -\\cos\\alpha$, $\\tan(\\pi + \\alpha) = \\tan\\alpha$. Mẹo nhớ: “cos đối, sin bù, phụ chéo, hơn kém $\\pi$ tang côtang”"
]
},
{
"t": "Bài 2. Công thức lượng giác",
"l": [
"**Công thức cộng:** $\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$; $\\ \\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$",
"**Cộng với tang:** $\\tan(a \\pm b) = \\dfrac{\\tan a \\pm \\tan b}{1 \\mp \\tan a\\tan b}$",
"**Nhân đôi:** $\\sin 2a = 2\\sin a\\cos a$; $\\ \\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$; $\\ \\tan 2a = \\dfrac{2\\tan a}{1 - \\tan^2 a}$",
"**Hạ bậc:** $\\cos^2 a = \\dfrac{1 + \\cos 2a}{2}$; $\\ \\sin^2 a = \\dfrac{1 - \\cos 2a}{2}$",
"**Tích thành tổng:** $\\cos a\\cos b = \\dfrac12[\\cos(a - b) + \\cos(a + b)]$; $\\ \\sin a\\sin b = \\dfrac12[\\cos(a - b) - \\cos(a + b)]$; $\\ \\sin a\\cos b = \\dfrac12[\\sin(a - b) + \\sin(a + b)]$",
"**Tổng thành tích:** $\\cos u + \\cos v = 2\\cos\\dfrac{u + v}{2}\\cos\\dfrac{u - v}{2}$; $\\ \\cos u - \\cos v = -2\\sin\\dfrac{u + v}{2}\\sin\\dfrac{u - v}{2}$",
"**Tổng thành tích (sin):** $\\sin u + \\sin v = 2\\sin\\dfrac{u + v}{2}\\cos\\dfrac{u - v}{2}$; $\\ \\sin u - \\sin v = 2\\cos\\dfrac{u + v}{2}\\sin\\dfrac{u - v}{2}$"
]
},
{
"t": "Bài 3. Hàm số lượng giác",
"l": [
"**Hàm số chẵn, lẻ:** $f$ chẵn nếu $f(-x) = f(x)$ (đồ thị đối xứng qua $Oy$); lẻ nếu $f(-x) = -f(x)$ (đồ thị đối xứng qua $O$), với $D$ đối xứng",
"**Hàm số tuần hoàn:** có $T \\ne 0$ để $f(x + T) = f(x)$ với mọi $x \\in D$; $T$ dương nhỏ nhất là **chu kì**",
"**$y = \\sin x$:** tập xác định $\\mathbb R$, tập giá trị $[-1; 1]$, hàm **lẻ**, chu kì $2\\pi$; đồng biến trên $\\left(-\\dfrac\\pi2 + k2\\pi; \\dfrac\\pi2 + k2\\pi\\right)$, nghịch biến trên $\\left(\\dfrac\\pi2 + k2\\pi; \\dfrac{3\\pi}2 + k2\\pi\\right)$",
"**$y = \\cos x$:** tập xác định $\\mathbb R$, tập giá trị $[-1; 1]$, hàm **chẵn**, chu kì $2\\pi$; đồng biến trên $(-\\pi + k2\\pi; k2\\pi)$, nghịch biến trên $(k2\\pi; \\pi + k2\\pi)$",
"**$y = \\tan x$:** xác định khi $x \\ne \\dfrac\\pi2 + k\\pi$, tập giá trị $\\mathbb R$, hàm lẻ, chu kì $\\pi$, đồng biến trên mỗi khoảng $\\left(-\\dfrac\\pi2 + k\\pi; \\dfrac\\pi2 + k\\pi\\right)$",
"**$y = \\cot x$:** xác định khi $x \\ne k\\pi$, tập giá trị $\\mathbb R$, hàm lẻ, chu kì $\\pi$, nghịch biến trên mỗi khoảng $(k\\pi; \\pi + k\\pi)$"
]
},
{
"t": "Bài 4. Phương trình lượng giác cơ bản",
"l": [
"**Phương trình tương đương:** có cùng tập nghiệm; cộng, trừ hai vế cùng một biểu thức, nhân chia với số khác 0 được phương trình tương đương",
"**$\\sin x = m$:** $|m| > 1$ vô nghiệm; $|m| \\le 1$, chọn $\\alpha$ với $\\sin\\alpha = m$: $x = \\alpha + k2\\pi$ hoặc $x = \\pi - \\alpha + k2\\pi$ $(k \\in \\mathbb Z)$",
"**Tổng quát:** $\\sin u = \\sin v \\Leftrightarrow u = v + k2\\pi$ hoặc $u = \\pi - v + k2\\pi$",
"**$\\cos x = m$:** $|m| > 1$ vô nghiệm; $|m| \\le 1$, chọn $\\alpha$ với $\\cos\\alpha = m$: $x = \\pm\\alpha + k2\\pi$; $\\ \\cos u = \\cos v \\Leftrightarrow u = \\pm v + k2\\pi$",
"**$\\tan x = m$:** $x = \\alpha + k\\pi$ với $\\tan\\alpha = m$ (điều kiện $x \\ne \\dfrac\\pi2 + k\\pi$); **$\\cot x = m$:** $x = \\alpha + k\\pi$ với $\\cot\\alpha = m$ (điều kiện $x \\ne k\\pi$)",
"**Đặc biệt:** $\\sin x = 0 \\Leftrightarrow x = k\\pi$; $\\ \\sin x = 1 \\Leftrightarrow x = \\dfrac\\pi2 + k2\\pi$; $\\ \\sin x = -1 \\Leftrightarrow x = -\\dfrac\\pi2 + k2\\pi$",
"**Đặc biệt (cos):** $\\cos x = 0 \\Leftrightarrow x = \\dfrac\\pi2 + k\\pi$; $\\ \\cos x = 1 \\Leftrightarrow x = k2\\pi$; $\\ \\cos x = -1 \\Leftrightarrow x = \\pi + k2\\pi$",
"**Độ:** nếu đề cho bằng độ thì dùng $x = \\alpha + k360^\\circ$, $x = 180^\\circ - \\alpha + k360^\\circ$; không trộn độ với radian trong cùng công thức"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Chu kì:** $y = \\sin(ax + b)$, $y = \\cos(ax + b)$ có chu kì $\\dfrac{2\\pi}{|a|}$; $y = \\tan(ax + b)$, $y = \\cot(ax + b)$ có chu kì $\\dfrac{\\pi}{|a|}$",
"**Giá trị lớn nhất, nhỏ nhất:** $-1 \\le \\sin u \\le 1$; $\\ a\\sin x + b\\cos x$ có giá trị trong $\\left[-\\sqrt{a^2 + b^2}; \\sqrt{a^2 + b^2}\\right]$",
"**Đếm nghiệm trên một khoảng:** giải ra họ nghiệm, cho $x$ thuộc khoảng đó rồi tìm các số nguyên $k$",
"**Đưa về cùng tên:** $\\sin u = \\cos v \\Leftrightarrow \\sin u = \\sin\\left(\\dfrac\\pi2 - v\\right)$; $\\ \\sin u = -\\sin v \\Leftrightarrow \\sin u = \\sin(-v)$"
]
}
]
},
"11|1": {
"ten": "Chương II. Dãy số. Cấp số cộng và cấp số nhân",
"sgk": "Toán 11 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 5. Dãy số",
"l": [
"**Dãy số vô hạn:** hàm số $u: \\mathbb N^* \\to \\mathbb R$, viết $u_1, u_2, \\dots, u_n, \\dots$; $u_n$ là **số hạng tổng quát**",
"**Dãy số hữu hạn:** hàm số xác định trên $\\{1; 2; \\dots; m\\}$; $u_1$ là số hạng đầu, $u_m$ là số hạng cuối",
"**Cách cho dãy số:** liệt kê; công thức số hạng tổng quát; **hệ thức truy hồi** (cho $u_1$ và cách tính $u_{n+1}$ theo $u_n$); mô tả bằng lời",
"**Dãy tăng:** $u_{n+1} > u_n$ với mọi $n$; **dãy giảm:** $u_{n+1} < u_n$ với mọi $n$",
"**Cách xét:** xét dấu hiệu $u_{n+1} - u_n$; hoặc (khi $u_n > 0$ với mọi $n$) so sánh thương $\\dfrac{u_{n+1}}{u_n}$ với 1",
"**Bị chặn:** bị chặn trên nếu có $M$: $u_n \\le M$ với mọi $n$; bị chặn dưới nếu có $m$: $u_n \\ge m$ với mọi $n$; bị chặn nếu vừa bị chặn trên vừa bị chặn dưới"
]
},
{
"t": "Bài 6. Cấp số cộng",
"l": [
"**Định nghĩa:** $u_{n+1} = u_n + d$ với mọi $n \\ge 1$; $d$ là **công sai**, $d = u_{n+1} - u_n$",
"**Số hạng tổng quát:** $u_n = u_1 + (n - 1)d$ $(n \\ge 2)$",
"**Tính chất:** $u_k = \\dfrac{u_{k-1} + u_{k+1}}{2}$ $(k \\ge 2)$; ba số $a, b, c$ lập cấp số cộng $\\Leftrightarrow a + c = 2b$",
"**Tổng $n$ số hạng đầu:** $S_n = \\dfrac{n(u_1 + u_n)}{2} = \\dfrac{n[2u_1 + (n - 1)d]}{2}$"
]
},
{
"t": "Bài 7. Cấp số nhân",
"l": [
"**Định nghĩa:** $u_{n+1} = u_n \\cdot q$ với mọi $n \\ge 1$; $q$ là **công bội**",
"**Số hạng tổng quát:** $u_n = u_1 \\cdot q^{n-1}$ $(n \\ge 2)$",
"**Tính chất:** $u_k^2 = u_{k-1} \\cdot u_{k+1}$ $(k \\ge 2)$; ba số $a, b, c$ lập cấp số nhân $\\Leftrightarrow b^2 = ac$",
"**Tổng $n$ số hạng đầu:** $S_n = \\dfrac{u_1(1 - q^n)}{1 - q}$ $(q \\ne 1)$; khi $q = 1$ thì $S_n = n u_1$"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Tìm $u_1$, $d$ (hoặc $u_1$, $q$):** viết các số hạng đề cho theo $u_1$ và $d$ (hoặc $q$) rồi giải hệ",
"**Lãi kép, tăng trưởng đều theo phần trăm:** là cấp số nhân với $q = 1 + r$; giảm đều $r\\%$ thì $q = 1 - r$",
"**Xếp gạch, ghế theo hàng, tăng đều mỗi lần một lượng:** là cấp số cộng",
"**Dãy truy hồi** $u_{n+1} = qu_n + c$ (mở rộng): đặt $v_n = u_n - k$ với $k = qk + c$ thì $(v_n)$ là cấp số nhân công bội $q$"
]
}
]
},
"11|5": {
"ten": "Chương VI. Hàm số mũ và hàm số lôgarit",
"sgk": "Toán 11 – Kết nối tri thức với cuộc sống, tập hai",
"bai": [
{
"t": "Bài 18. Luỹ thừa với số mũ thực",
"l": [
"**Số mũ nguyên:** $a^n = a \\cdot a \\cdots a$ ($n$ thừa số); $a^0 = 1$, $a^{-n} = \\dfrac{1}{a^n}$ $(a \\ne 0,\\ n \\in \\mathbb N^*)$; $0^0$ và $0^{-n}$ không có nghĩa",
"**Căn bậc $n$:** $b$ là căn bậc $n$ của $a$ khi $b^n = a$. $n$ lẻ: có duy nhất $\\sqrt[n]{a}$. $n$ chẵn: $a < 0$ không có; $a = 0$ có một căn là 0; $a > 0$ có hai căn $\\pm\\sqrt[n]{a}$",
"**Tính chất căn:** $\\sqrt[n]{a} \\cdot \\sqrt[n]{b} = \\sqrt[n]{ab}$; $\\ \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}} = \\sqrt[n]{\\dfrac ab}$; $\\ \\left(\\sqrt[n]{a}\\right)^m = \\sqrt[n]{a^m}$; $\\ \\sqrt[n]{\\sqrt[k]{a}} = \\sqrt[nk]{a}$ (với điều kiện các căn có nghĩa)",
"**Căn của luỹ thừa:** $\\sqrt[n]{a^n} = a$ nếu $n$ lẻ; $\\ \\sqrt[n]{a^n} = |a|$ nếu $n$ chẵn",
"**Số mũ hữu tỉ:** $a^{\\frac mn} = \\sqrt[n]{a^m}$ $(a > 0,\\ m \\in \\mathbb Z,\\ n \\in \\mathbb N,\\ n \\ge 2)$; số mũ thực $a^\\alpha$ $(a > 0)$ là giới hạn của $a^{r_n}$ với $r_n \\to \\alpha$",
"**Tính chất luỹ thừa** $(a, b > 0)$: $a^\\alpha a^\\beta = a^{\\alpha + \\beta}$; $\\ \\dfrac{a^\\alpha}{a^\\beta} = a^{\\alpha - \\beta}$; $\\ (a^\\alpha)^\\beta = a^{\\alpha\\beta}$; $\\ (ab)^\\alpha = a^\\alpha b^\\alpha$; $\\ \\left(\\dfrac ab\\right)^\\alpha = \\dfrac{a^\\alpha}{b^\\alpha}$",
"**So sánh:** $a > 1$: $a^\\alpha > a^\\beta \\Leftrightarrow \\alpha > \\beta$; $\\ 0 < a < 1$: $a^\\alpha > a^\\beta \\Leftrightarrow \\alpha < \\beta$"
]
},
{
"t": "Bài 19. Lôgarit",
"l": [
"**Định nghĩa:** với $0 < a \\ne 1$, $b > 0$: $\\log_a b = \\alpha \\Leftrightarrow a^\\alpha = b$",
"**Lôgarit thập phân, tự nhiên:** $\\log b = \\lg b = \\log_{10} b$; $\\ \\ln b = \\log_e b$ $(e \\approx 2{,}718)$",
"**Tính chất cơ bản:** $\\log_a 1 = 0$; $\\ \\log_a a = 1$; $\\ \\log_a a^\\alpha = \\alpha$; $\\ a^{\\log_a b} = b$",
"**Lôgarit của tích, thương** $(b, c > 0)$: $\\log_a(bc) = \\log_a b + \\log_a c$; $\\ \\log_a \\dfrac bc = \\log_a b - \\log_a c$; $\\ \\log_a \\dfrac1b = -\\log_a b$",
"**Lôgarit của luỹ thừa:** $\\log_a b^\\alpha = \\alpha\\log_a b$; $\\ \\log_a \\sqrt[n]{b} = \\dfrac1n\\log_a b$",
"**Đổi cơ số** $(0 < c \\ne 1)$: $\\log_a b = \\dfrac{\\log_c b}{\\log_c a}$; $\\ \\log_a b = \\dfrac{1}{\\log_b a}$ $(b \\ne 1)$; $\\ \\log_{a^\\alpha} b = \\dfrac1\\alpha\\log_a b$ $(\\alpha \\ne 0)$"
]
},
{
"t": "Bài 20. Hàm số mũ và hàm số lôgarit",
"l": [
"**Hàm số mũ** $y = a^x$ $(0 < a \\ne 1)$: tập xác định $\\mathbb R$, tập giá trị $(0; +\\infty)$",
"**Biến thiên:** $a > 1$ đồng biến; $0 < a < 1$ nghịch biến trên $\\mathbb R$. Đồ thị qua $(0; 1)$ và $(1; a)$, nằm phía trên trục $Ox$, nhận $Ox$ làm tiệm cận ngang",
"**Hàm số lôgarit** $y = \\log_a x$ $(0 < a \\ne 1)$: tập xác định $(0; +\\infty)$, tập giá trị $\\mathbb R$",
"**Biến thiên:** $a > 1$ đồng biến; $0 < a < 1$ nghịch biến trên $(0; +\\infty)$. Đồ thị qua $(1; 0)$ và $(a; 1)$, nằm bên phải trục $Oy$, nhận $Oy$ làm tiệm cận đứng",
"**Liên hệ:** đồ thị $y = a^x$ và $y = \\log_a x$ đối xứng nhau qua đường thẳng $y = x$"
]
},
{
"t": "Bài 21. Phương trình, bất phương trình mũ và lôgarit",
"l": [
"**Phương trình mũ cơ bản** $a^x = b$ $(0 < a \\ne 1)$: $b \\le 0$ vô nghiệm; $b > 0$ có nghiệm duy nhất $x = \\log_a b$",
"**Cùng cơ số:** $a^{u(x)} = a^{v(x)} \\Leftrightarrow u(x) = v(x)$",
"**Phương trình lôgarit cơ bản** $\\log_a x = b$ $(0 < a \\ne 1)$: luôn có nghiệm duy nhất $x = a^b$",
"**Cùng cơ số:** $\\log_a u(x) = \\log_a v(x) \\Leftrightarrow u(x) = v(x) > 0$ (nhớ **điều kiện** biểu thức trong lôgarit dương)",
"**Bất phương trình mũ:** $a > 1$: $a^{u} > a^{v} \\Leftrightarrow u > v$; $\\ 0 < a < 1$: $a^{u} > a^{v} \\Leftrightarrow u < v$ (**đổi chiều**)",
"**Bất phương trình mũ cơ bản** $a^x > b$: $b \\le 0$ thì nghiệm đúng với mọi $x$; $b > 0$: $x > \\log_a b$ (nếu $a > 1$), $x < \\log_a b$ (nếu $0 < a < 1$)",
"**Bất phương trình lôgarit:** $a > 1$: $\\log_a u > \\log_a v \\Leftrightarrow u > v > 0$; $\\ 0 < a < 1$: $\\log_a u > \\log_a v \\Leftrightarrow 0 < u < v$",
"**Phương pháp:** đưa về cùng cơ số; đặt ẩn phụ ($t = a^x > 0$, $t = \\log_a x$); lấy lôgarit hai vế (lôgarit hoá)"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Tích lôgarit nối tiếp:** $\\log_a b \\cdot \\log_b c = \\log_a c$",
"**Lãi kép:** gửi $A$ đồng, lãi $r$ mỗi kì thì sau $n$ kì có $T_n = A(1 + r)^n$; số kì cần: $n = \\log_{1 + r}\\dfrac{T}{A}$",
"**Tăng trưởng mũ:** $S = Ae^{rt}$; phân rã (chất phóng xạ): $m(t) = m_0\\left(\\dfrac12\\right)^{t/T}$ với $T$ là chu kì bán rã",
"**Độ pH:** $\\text{pH} = -\\log[\\text{H}^+]$"
]
}
]
},
"12|0": {
"ten": "Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số",
"sgk": "Toán 12 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 1. Tính đơn điệu và cực trị của hàm số",
"l": [
"**Định lí:** $f'(x) > 0$ với mọi $x \\in K$ thì $f$ **đồng biến** trên $K$; $f'(x) < 0$ với mọi $x \\in K$ thì $f$ **nghịch biến** trên $K$",
"**Chú ý:** nếu $f'(x) \\ge 0$ (hoặc $\\le 0$) trên $K$ và $f'(x) = 0$ chỉ tại hữu hạn điểm thì $f$ vẫn đồng biến (nghịch biến) trên $K$",
"**Xét tính đơn điệu:** tìm tập xác định; tính $f'(x)$, tìm các điểm $f'(x) = 0$ hoặc không xác định; lập bảng biến thiên; kết luận các khoảng đồng biến, nghịch biến",
"**Cực trị:** $x_0$ là **điểm cực đại** nếu có khoảng $(a; b) \\ni x_0$ mà $f(x) < f(x_0)$ với mọi $x \\ne x_0$ thuộc khoảng đó; tương tự với **điểm cực tiểu** ($f(x) > f(x_0)$)",
"**Phân biệt:** $x_0$ là điểm cực trị (hoành độ); $f(x_0)$ là giá trị cực trị (cực đại $y_{\\text{CĐ}}$, cực tiểu $y_{\\text{CT}}$); $(x_0; f(x_0))$ là điểm cực trị của đồ thị",
"**Dấu hiệu:** $f'$ đổi dấu từ $+$ sang $-$ khi qua $x_0$ thì $x_0$ là điểm cực đại; đổi dấu từ $-$ sang $+$ thì $x_0$ là điểm cực tiểu",
"**Tìm cực trị:** tìm tập xác định; tính $f'$, tìm các điểm $f' = 0$ hoặc không xác định; lập bảng biến thiên; đọc cực trị"
]
},
{
"t": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
"l": [
"**Định nghĩa:** $M = \\max_D f$ nếu $f(x) \\le M$ với mọi $x \\in D$ và có $x_0 \\in D$ để $f(x_0) = M$; tương tự với $m = \\min_D f$",
"**Trên đoạn $[a; b]$** ($f$ liên tục): tìm các điểm $x_1, \\dots, x_n \\in (a; b)$ mà $f'(x) = 0$ hoặc không xác định",
"**Tiếp theo:** tính $f(a)$, $f(x_1)$, …, $f(x_n)$, $f(b)$; số lớn nhất là $\\max_{[a;b]} f$, số nhỏ nhất là $\\min_{[a;b]} f$",
"**Trên khoảng:** lập bảng biến thiên rồi đọc; có thể **không** tồn tại giá trị lớn nhất hoặc nhỏ nhất",
"**Chú ý:** hàm liên tục trên một đoạn luôn có giá trị lớn nhất và nhỏ nhất trên đoạn đó"
]
},
{
"t": "Bài 3. Đường tiệm cận của đồ thị hàm số",
"l": [
"**Tiệm cận ngang** $y = y_0$: nếu $\\lim\\limits_{x \\to +\\infty} f(x) = y_0$ hoặc $\\lim\\limits_{x \\to -\\infty} f(x) = y_0$",
"**Tiệm cận đứng** $x = x_0$: nếu ít nhất một trong các giới hạn $\\lim\\limits_{x \\to x_0^+} f(x)$, $\\lim\\limits_{x \\to x_0^-} f(x)$ bằng $+\\infty$ hoặc $-\\infty$",
"**Tiệm cận xiên** $y = ax + b$ $(a \\ne 0)$: nếu $\\lim\\limits_{x \\to +\\infty}[f(x) - (ax + b)] = 0$ hoặc $\\lim\\limits_{x \\to -\\infty}[f(x) - (ax + b)] = 0$",
"**Tìm tiệm cận xiên:** $a = \\lim\\limits_{x \\to \\pm\\infty}\\dfrac{f(x)}{x}$, $\\ b = \\lim\\limits_{x \\to \\pm\\infty}[f(x) - ax]$",
"**Hàm phân thức** $y = \\dfrac{ax + b}{cx + d}$ $(c \\ne 0,\\ ad - bc \\ne 0)$: tiệm cận đứng $x = -\\dfrac dc$, tiệm cận ngang $y = \\dfrac ac$"
]
},
{
"t": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
"l": [
"**Sơ đồ khảo sát – 1:** tìm tập xác định",
"**2 – Sự biến thiên:** tính $y'$, tìm các điểm $y' = 0$ hoặc không xác định; tìm giới hạn tại vô cực, giới hạn vô cực và tiệm cận (nếu có); lập bảng biến thiên; kết luận chiều biến thiên, cực trị",
"**3 – Vẽ đồ thị:** xác định giao điểm với các trục, điểm đặc biệt; vẽ đồ thị dựa vào bảng biến thiên",
"**Hàm bậc ba** $y = ax^3 + bx^2 + cx + d$ $(a \\ne 0)$: có 2 cực trị khi $y' = 0$ có hai nghiệm phân biệt; đồ thị có **tâm đối xứng** là điểm có hoành độ là nghiệm của $y'' = 0$",
"**Hàm** $y = \\dfrac{ax + b}{cx + d}$: đơn điệu trên từng khoảng xác định; tâm đối xứng là **giao điểm hai tiệm cận**",
"**Hàm** $y = \\dfrac{ax^2 + bx + c}{mx + n}$: có tiệm cận đứng và tiệm cận xiên; tâm đối xứng là giao điểm hai tiệm cận",
"**Số nghiệm của phương trình** $f(x) = m$: bằng số giao điểm của đồ thị $y = f(x)$ với đường thẳng $y = m$"
]
},
{
"t": "Bài 5. Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn",
"l": [
"**Tốc độ thay đổi:** đạo hàm $f'(x)$ là tốc độ thay đổi tức thời của đại lượng $f$ theo $x$",
"**Chuyển động:** vận tốc $v(t) = s'(t)$; gia tốc $a(t) = v'(t)$",
"**Kinh tế:** chi phí biên $C'(x)$, doanh thu biên $R'(x)$; lợi nhuận $P(x) = R(x) - C(x)$",
"**Bài toán tối ưu:** chọn ẩn và điều kiện; lập hàm số cần tìm giá trị lớn nhất (nhỏ nhất); dùng đạo hàm tìm giá trị đó trên tập điều kiện; trả lời"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Nghiệm bội:** $f'$ chỉ đổi dấu qua nghiệm **bội lẻ**; nghiệm bội chẵn không là điểm cực trị",
"**Dấu hiệu đạo hàm cấp hai** (mở rộng): $f'(x_0) = 0$, $f''(x_0) < 0$ thì $x_0$ là điểm cực đại; $f''(x_0) > 0$ thì là điểm cực tiểu",
"**Đọc bảng biến thiên / đồ thị $f'$:** khoảng $f' > 0$ thì $f$ tăng; $f'$ đổi dấu ở đâu thì $f$ có cực trị ở đó",
"**Hộp không nắp** từ tấm vuông cạnh $a$, cắt bốn góc hình vuông cạnh $x$: $V = x(a - 2x)^2$ lớn nhất khi $x = \\dfrac a6$"
]
}
]
},
"12|1": {
"ten": "Chương II. Vectơ và hệ trục toạ độ trong không gian",
"sgk": "Toán 12 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 6. Vectơ trong không gian",
"l": [
"**Vectơ trong không gian:** đoạn thẳng có hướng; các khái niệm giá, độ dài, cùng phương, cùng hướng, bằng nhau, vectơ – không giống trong mặt phẳng",
"**Quy tắc ba điểm, hình bình hành, hiệu:** $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$; $\\ \\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$",
"**Quy tắc hình hộp:** hình hộp $ABCD.A'B'C'D'$ có $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$",
"**Tích với một số:** như trong mặt phẳng; $\\vec b$ cùng phương $\\vec a \\ne \\vec 0$ khi có $k$ để $\\vec b = k\\vec a$",
"**Vectơ đối, hai vectơ bằng nhau:** $\\overrightarrow{BA} = -\\overrightarrow{AB}$; trong hình hộp các cạnh song song, cùng hướng cho vectơ bằng nhau, vd $\\overrightarrow{AA'} = \\overrightarrow{BB'} = \\overrightarrow{CC'}$, $\\overrightarrow{A'C'} = \\overrightarrow{AC}$",
"**Ứng dụng vật lí:** hợp lực $\\vec F = \\vec F_1 + \\vec F_2$; công của lực $\\vec F$ làm vật dịch chuyển theo $\\vec d$ là $A = \\vec F \\cdot \\vec d$",
"**Góc giữa hai vectơ** $(\\vec a, \\vec b)$ từ $0^\\circ$ đến $180^\\circ$; **tích vô hướng** $\\vec a \\cdot \\vec b = |\\vec a||\\vec b|\\cos(\\vec a, \\vec b)$; $\\vec a \\perp \\vec b \\Leftrightarrow \\vec a \\cdot \\vec b = 0$",
"**Trọng tâm tứ diện** (mở rộng): $G$ là trọng tâm tứ diện $ABCD$ khi $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\vec 0$"
]
},
{
"t": "Bài 7. Hệ trục toạ độ trong không gian",
"l": [
"**Hệ trục $Oxyz$:** ba trục $Ox, Oy, Oz$ đôi một vuông góc tại gốc $O$, các vectơ đơn vị $\\vec i, \\vec j, \\vec k$",
"**Toạ độ điểm:** $M(x; y; z) \\Leftrightarrow \\overrightarrow{OM} = x\\vec i + y\\vec j + z\\vec k$ ($x$ hoành độ, $y$ tung độ, $z$ cao độ)",
"**Toạ độ vectơ:** $\\vec a = (a_1; a_2; a_3) \\Leftrightarrow \\vec a = a_1\\vec i + a_2\\vec j + a_3\\vec k$; $\\ \\overrightarrow{AB} = (x_B - x_A;\\ y_B - y_A;\\ z_B - z_A)$",
"**Hình chiếu của $M(x; y; z)$:** lên $(Oxy)$ là $(x; y; 0)$; lên $(Oyz)$ là $(0; y; z)$; lên $(Oxz)$ là $(x; 0; z)$; lên trục $Ox$ là $(x; 0; 0)$, $Oy$ là $(0; y; 0)$, $Oz$ là $(0; 0; z)$",
"**Điểm thuộc mặt phẳng toạ độ, trục toạ độ:** thuộc $(Oxy)$ khi $z = 0$; thuộc $(Oyz)$ khi $x = 0$; thuộc $(Oxz)$ khi $y = 0$; thuộc trục $Oz$ khi $x = y = 0$",
"**Tìm điểm cuối:** $\\overrightarrow{AB} = (a; b; c)$ thì $B(x_A + a;\\ y_A + b;\\ z_A + c)$"
]
},
{
"t": "Bài 8. Biểu thức toạ độ của các phép toán vectơ",
"l": [
"**Phép toán:** $\\vec a \\pm \\vec b = (a_1 \\pm b_1;\\ a_2 \\pm b_2;\\ a_3 \\pm b_3)$; $\\ k\\vec a = (ka_1; ka_2; ka_3)$",
"**Tích vô hướng:** $\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3$; $\\ \\vec a \\perp \\vec b \\Leftrightarrow a_1b_1 + a_2b_2 + a_3b_3 = 0$",
"**Độ dài:** $|\\vec a| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$; $\\ AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$",
"**Góc:** $\\cos(\\vec a, \\vec b) = \\dfrac{a_1b_1 + a_2b_2 + a_3b_3}{\\sqrt{a_1^2 + a_2^2 + a_3^2} \\cdot \\sqrt{b_1^2 + b_2^2 + b_3^2}}$",
"**Cùng phương:** $\\vec b = k\\vec a$ (với $\\vec a \\ne \\vec 0$); khi các toạ độ của $\\vec a$ khác 0: $\\dfrac{b_1}{a_1} = \\dfrac{b_2}{a_2} = \\dfrac{b_3}{a_3}$",
"**Trung điểm $M$ của $AB$:** $M\\left(\\dfrac{x_A + x_B}{2}; \\dfrac{y_A + y_B}{2}; \\dfrac{z_A + z_B}{2}\\right)$",
"**Trọng tâm $G$ của tam giác $ABC$:** $G\\left(\\dfrac{x_A + x_B + x_C}{3}; \\dfrac{y_A + y_B + y_C}{3}; \\dfrac{z_A + z_B + z_C}{3}\\right)$"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Hình bình hành $ABCD$** $\\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{DC}$ (hoặc $\\overrightarrow{AD} = \\overrightarrow{BC}$)",
"**Tích có hướng** (dùng tiếp ở Chương V): $[\\vec a, \\vec b] = (a_2b_3 - a_3b_2;\\ a_3b_1 - a_1b_3;\\ a_1b_2 - a_2b_1)$; $\\ S_{ABC} = \\dfrac12\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}]\\right|$",
"**Ba điểm thẳng hàng:** $\\overrightarrow{AB}$, $\\overrightarrow{AC}$ cùng phương ($\\overrightarrow{AC} = t\\overrightarrow{AB}$)",
"**Điểm theo đẳng thức vectơ:** $\\overrightarrow{AM} = k\\overrightarrow{AB}$ thì $x_M = x_A + k(x_B - x_A)$ (tương tự $y, z$); $M$ thuộc đoạn $AB$, $MA = kMB$ thì $\\overrightarrow{AM} = \\dfrac{k}{k + 1}\\overrightarrow{AB}$",
"**Hình hộp trong toạ độ:** từ $\\overrightarrow{AC'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$ suy ra $C' = B + D + A' - 2A$ (cộng, trừ từng toạ độ)",
"**Chuyển động thẳng đều:** xuất phát tại $P_0$, vectơ vận tốc $\\vec v$, sau thời gian $t$ ở vị trí $P = P_0 + t\\vec v$",
"**Bài toán thực tế** (drone, ánh sáng, lực): chọn hệ trục thích hợp, đặt toạ độ các điểm rồi tính bằng vectơ"
]
}
]
},
"12|4": {
"ten": "Chương V. Phương pháp toạ độ trong không gian",
"sgk": "Toán 12 – Kết nối tri thức với cuộc sống, tập hai",
"bai": [
{
"t": "Bài 14. Phương trình mặt phẳng",
"l": [
"**Vectơ pháp tuyến (VTPT):** $\\vec n \\ne \\vec 0$ có giá vuông góc với $(P)$; nếu $\\vec n$ là VTPT thì $k\\vec n$ $(k \\ne 0)$ cũng là VTPT",
"**Điểm thuộc mặt phẳng:** $M(x_0; y_0; z_0) \\in (P): Ax + By + Cz + D = 0 \\Leftrightarrow Ax_0 + By_0 + Cz_0 + D = 0$ (thay toạ độ vào thấy bằng $0$)",
"**Mặt phẳng toạ độ:** $(Oxy): z = 0$; $(Oyz): x = 0$; $(Oxz): y = 0$; mặt phẳng qua $M_0$ song song với $(Oxy)$ là $z = z_0$ (tương tự với hai mặt kia)",
"**Cặp vectơ chỉ phương:** $\\vec u, \\vec v$ không cùng phương, có giá song song hoặc nằm trong $(P)$; khi đó $\\vec n = [\\vec u, \\vec v]$ là một VTPT của $(P)$",
"**Tích có hướng:** $[\\vec u, \\vec v] = (u_2v_3 - u_3v_2;\\ u_3v_1 - u_1v_3;\\ u_1v_2 - u_2v_1)$, vuông góc với cả $\\vec u$ và $\\vec v$",
"**Phương trình tổng quát:** $Ax + By + Cz + D = 0$ $(A^2 + B^2 + C^2 > 0)$, có VTPT $\\vec n = (A; B; C)$",
"**Qua $M_0(x_0; y_0; z_0)$, VTPT $(A; B; C)$:** $A(x - x_0) + B(y - y_0) + C(z - z_0) = 0$",
"**Qua ba điểm $A, B, C$ không thẳng hàng:** VTPT $\\vec n = [\\overrightarrow{AB}, \\overrightarrow{AC}]$",
"**Phương trình theo đoạn chắn:** qua $A(a; 0; 0)$, $B(0; b; 0)$, $C(0; 0; c)$ $(abc \\ne 0)$: $\\dfrac xa + \\dfrac yb + \\dfrac zc = 1$",
"**Song song, vuông góc:** $(P) \\parallel (Q)$ khi $\\vec n_P$, $\\vec n_Q$ cùng phương và $(P)$, $(Q)$ không trùng nhau; $(P) \\perp (Q) \\Leftrightarrow \\vec n_P \\cdot \\vec n_Q = 0$",
"**Khoảng cách từ $M_0$ đến $(P)$:** $d(M_0, (P)) = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}$; riêng khoảng cách đến $(Oxy)$ là $|z_0|$, đến $(Oyz)$ là $|x_0|$, đến $(Oxz)$ là $|y_0|$",
"**Mặt phẳng song song với $(Q): Ax + By + Cz + D = 0$:** có dạng $Ax + By + Cz + D' = 0$ với $D' \\ne D$ (giữ nguyên VTPT)"
]
},
{
"t": "Bài 15. Phương trình đường thẳng trong không gian",
"l": [
"**Vectơ chỉ phương (VTCP):** $\\vec u \\ne \\vec 0$ có giá song song hoặc trùng với $\\Delta$",
"**Phương trình tham số:** qua $M_0(x_0; y_0; z_0)$, VTCP $\\vec u = (a; b; c)$: $\\begin{cases} x = x_0 + at \\\\ y = y_0 + bt \\\\ z = z_0 + ct \\end{cases}$ $(t \\in \\mathbb R)$",
"**Phương trình chính tắc** $(abc \\ne 0)$: $\\dfrac{x - x_0}{a} = \\dfrac{y - y_0}{b} = \\dfrac{z - z_0}{c}$",
"**Điểm thuộc đường thẳng:** thay toạ độ vào phương trình chính tắc thì ba tỉ số bằng nhau; với phương trình tham số thì cả ba phương trình cho cùng một giá trị $t$",
"**Qua hai điểm $A, B$:** VTCP $\\vec u = \\overrightarrow{AB}$",
"**Vị trí tương đối** của $\\Delta$ (qua $M$, VTCP $\\vec u$) và $\\Delta'$ (qua $M'$, VTCP $\\vec u'$): trùng nhau khi $\\vec u, \\vec u', \\overrightarrow{MM'}$ cùng phương; song song khi $\\vec u, \\vec u'$ cùng phương nhưng $M \\notin \\Delta'$",
"**Cắt nhau, chéo nhau:** $\\vec u, \\vec u'$ không cùng phương; cắt nhau khi $[\\vec u, \\vec u'] \\cdot \\overrightarrow{MM'} = 0$; chéo nhau khi $[\\vec u, \\vec u'] \\cdot \\overrightarrow{MM'} \\ne 0$",
"**Vuông góc:** $\\Delta \\perp \\Delta' \\Leftrightarrow \\vec u \\cdot \\vec u' = 0$; $\\ \\Delta \\perp (P)$ khi $\\vec u$ cùng phương với $\\vec n_P$"
]
},
{
"t": "Bài 16. Công thức tính góc trong không gian",
"l": [
"**Góc giữa hai đường thẳng:** $\\cos(\\Delta, \\Delta') = \\dfrac{|\\vec u \\cdot \\vec u'|}{|\\vec u| \\cdot |\\vec u'|}$ (góc từ $0^\\circ$ đến $90^\\circ$)",
"**Góc giữa đường thẳng và mặt phẳng:** $\\sin(\\Delta, (P)) = \\dfrac{|\\vec u \\cdot \\vec n|}{|\\vec u| \\cdot |\\vec n|}$",
"**Góc giữa hai mặt phẳng:** $\\cos((P), (Q)) = \\dfrac{|\\vec n_P \\cdot \\vec n_Q|}{|\\vec n_P| \\cdot |\\vec n_Q|}$",
"**Lưu ý:** góc giữa đường thẳng và mặt phẳng dùng **sin** (vì $\\vec n$ vuông góc với mặt phẳng); hai góc kia dùng **côsin**; luôn có dấu giá trị tuyệt đối"
]
},
{
"t": "Bài 17. Phương trình mặt cầu",
"l": [
"**Mặt cầu** tâm $I(a; b; c)$, bán kính $R$: $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$",
"**Dạng khai triển:** $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$ là phương trình mặt cầu khi $a^2 + b^2 + c^2 - d > 0$; tâm $I(a; b; c)$, $R = \\sqrt{a^2 + b^2 + c^2 - d}$",
"**Điểm và mặt cầu:** $IM < R$ thì $M$ nằm trong; $IM = R$ thì $M$ thuộc mặt cầu; $IM > R$ thì $M$ nằm ngoài",
"**Mặt cầu đường kính $AB$:** tâm là trung điểm $AB$, $R = \\dfrac{AB}{2}$",
"**Ứng dụng thực tế:** vùng phủ sóng của trạm phát, tầm quan sát của radar, … là hình cầu; điểm thuộc vùng khi khoảng cách tới tâm không vượt quá $R$"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Mặt cầu tiếp xúc $(P)$:** $R = d(I, (P))$; $\\ d(I, (P)) < R$ thì $(P)$ cắt mặt cầu theo đường tròn bán kính $r = \\sqrt{R^2 - d^2}$",
"**Giao điểm đường thẳng – mặt phẳng:** thay $x, y, z$ theo $t$ vào phương trình mặt phẳng, tìm $t$",
"**Hình chiếu vuông góc của $M$ lên $(P)$:** viết đường thẳng qua $M$ nhận $\\vec n_P$ làm VTCP rồi tìm giao điểm với $(P)$",
"**Khoảng cách giữa hai mặt phẳng song song** $Ax + By + Cz + D = 0$ và $Ax + By + Cz + D' = 0$: $\\dfrac{|D - D'|}{\\sqrt{A^2 + B^2 + C^2}}$",
"**Điểm đối xứng qua mặt phẳng:** tìm hình chiếu $H$ của $M$ lên $(P)$; $H$ là trung điểm $MM'$ nên $M' = 2H - M$",
"**Đường thẳng cắt mặt cầu:** thay $x, y, z$ theo $t$ vào phương trình mặt cầu được phương trình bậc hai ẩn $t$; dây cung dài $|t_1 - t_2| \\cdot |\\vec u|$",
"**Hai mặt phẳng song song, vuông góc theo tham số $m$:** song song thì các hệ số $x, y, z$ tỉ lệ (hệ số tự do không tỉ lệ); vuông góc thì $\\vec n_P \\cdot \\vec n_Q = 0$",
"**Tìm $m$ để là mặt cầu bán kính $R$:** $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + m = 0$ có $R^2 = a^2 + b^2 + c^2 - m$"
]
}
]
},
"hsg|0": {
"ten": "HSG THCS – Số học",
"sgk": "Bồi dưỡng HSG Toán THCS – nền tảng Toán 6–9 Kết nối tri thức",
"bai": [
{
"t": "Chủ đề 1. Chữ số tận cùng",
"l": [
"**Tận cùng không đổi:** số tận cùng là $0; 1; 5; 6$ thì mọi luỹ thừa (số mũ $\\ge 1$) cũng tận cùng là chữ số đó",
"**Chu kì 4:** chữ số tận cùng của $a^n$ lặp lại theo chu kì 4 (với $a$ tận cùng $2; 3; 7; 8$), nên $a^{4k + r}$ có cùng chữ số tận cùng với $a^r$ $(r = 1; 2; 3; 4)$",
"**Hay dùng:** $a^{4k}$ tận cùng $6$ nếu $a$ tận cùng $2; 4; 6; 8$; tận cùng $1$ nếu $a$ tận cùng $1; 3; 7; 9$",
"**Tận cùng 4 và 9:** $4^{\\text{lẻ}}$ tận cùng $4$, $4^{\\text{chẵn}}$ tận cùng $6$; $9^{\\text{lẻ}}$ tận cùng $9$, $9^{\\text{chẵn}}$ tận cùng $1$"
]
},
{
"t": "Chủ đề 2. Số dư của luỹ thừa",
"l": [
"**Đồng dư:** $a \\equiv b \\pmod m$ khi $a$ và $b$ có cùng số dư khi chia cho $m$ (tức là $a - b$ chia hết cho $m$)",
"**Tính chất:** nếu $a \\equiv b$ và $c \\equiv d \\pmod m$ thì $a + c \\equiv b + d$, $\\ ac \\equiv bd \\pmod m$; $\\ a^n \\equiv b^n \\pmod m$",
"**Cách làm:** tìm luỹ thừa nhỏ của $a$ có số dư $1$ (hoặc $-1$) khi chia cho $m$, rồi tách số mũ theo đó; ví dụ $2^3 = 8 \\equiv 1 \\pmod 7$"
]
},
{
"t": "Chủ đề 3. Số ước",
"l": [
"**Công thức:** $n = p^a q^b r^c$ ($p, q, r$ nguyên tố khác nhau) có $(a + 1)(b + 1)(c + 1)$ ước",
"**Tổng các ước** (mở rộng): $\\left(1 + p + \\dots + p^a\\right)\\left(1 + q + \\dots + q^b\\right)\\cdots$",
"**Số có số ước lẻ** là số chính phương"
]
},
{
"t": "Chủ đề 4. ƯCLN – thuật toán Euclid",
"l": [
"**Thuật toán Euclid:** $\\text{ƯCLN}(a, b) = \\text{ƯCLN}(b, r)$ với $r$ là số dư khi chia $a$ cho $b$; lặp lại đến khi số dư bằng 0",
"**Tính chất:** $\\text{ƯCLN}(a, b) = \\text{ƯCLN}(a - b, b)$; $\\ \\text{ƯCLN}(a, b) \\cdot \\text{BCNN}(a, b) = a \\cdot b$",
"**Đặt ẩn:** nếu $\\text{ƯCLN}(a, b) = d$ thì $a = dm$, $b = dn$ với $\\text{ƯCLN}(m, n) = 1$",
"**Hai số liên tiếp** luôn nguyên tố cùng nhau; $\\text{ƯCLN}(n, n + 2)$ bằng $1$ hoặc $2$"
]
},
{
"t": "Chủ đề 5. Số chính phương",
"l": [
"**Số chính phương:** bình phương của một số tự nhiên; chỉ có thể tận cùng là $0; 1; 4; 5; 6; 9$",
"**Số dư:** số chính phương chia cho 3 dư $0$ hoặc $1$; chia cho 4 dư $0$ hoặc $1$; chia cho 8 (khi lẻ) dư $1$",
"**Kẹp giữa hai bình phương liên tiếp:** nếu $k^2 < N < (k + 1)^2$ thì $N$ không là số chính phương",
"**Phân tích:** trong phân tích ra thừa số nguyên tố của số chính phương, mọi số mũ đều chẵn"
]
},
{
"t": "Chủ đề 6. Đếm bội – bao hàm loại trừ",
"l": [
"**Số bội của $k$ từ $1$ đến $n$:** $\\left[\\dfrac nk\\right]$ (phần nguyên)",
"**Hai điều kiện:** $|A \\cup B| = |A| + |B| - |A \\cap B|$; số chia hết cho $a$ hoặc $b$ dùng $\\text{BCNN}(a, b)$ cho phần giao",
"**Ba điều kiện:** $|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |B \\cap C| - |C \\cap A| + |A \\cap B \\cap C|$"
]
},
{
"t": "Chủ đề 7. Phương trình nghiệm nguyên",
"l": [
"**Đưa về tích:** $xy + x + y = k$; cộng 1 vào hai vế được $(x + 1)(y + 1) = k + 1$, rồi xét các cặp ước",
"**Phương trình bậc nhất** $ax + by = c$ có nghiệm nguyên khi $c$ chia hết cho $\\text{ƯCLN}(a, b)$; biết một nghiệm $(x_0; y_0)$ thì $x = x_0 + \\dfrac bd t$, $y = y_0 - \\dfrac ad t$ ($d = \\text{ƯCLN}(a, b)$, $t \\in \\mathbb Z$)",
"**Chặn miền:** dùng bất đẳng thức để giới hạn giá trị của ẩn, rồi thử từng trường hợp",
"**Xét số dư:** hai vế phải có cùng số dư khi chia cho một số thích hợp (3, 4, 8, …)"
]
},
{
"t": "Chủ đề 8. Đồng dư – chia hết",
"l": [
"**Định lí Fermat nhỏ:** $p$ nguyên tố, $a$ không chia hết cho $p$ thì $a^{p - 1} \\equiv 1 \\pmod p$; với mọi $a$: $a^p \\equiv a \\pmod p$",
"**Tích các số liên tiếp:** tích $n$ số nguyên liên tiếp chia hết cho $n!$; ví dụ $n(n + 1)(n + 2)$ chia hết cho $6$",
"**Hiệu luỹ thừa:** $a^n - b^n$ chia hết cho $a - b$; $\\ a^n + b^n$ chia hết cho $a + b$ khi $n$ lẻ"
]
},
{
"t": "Chủ đề 9. Công thức Legendre – số chữ số 0 tận cùng",
"l": [
"**Số mũ của $p$ trong $n!$:** $\\left[\\dfrac np\\right] + \\left[\\dfrac n{p^2}\\right] + \\left[\\dfrac n{p^3}\\right] + \\dots$",
"**Số chữ số 0 tận cùng của $n!$:** $\\left[\\dfrac n5\\right] + \\left[\\dfrac n{25}\\right] + \\left[\\dfrac n{125}\\right] + \\dots$ (vì số thừa số 2 luôn nhiều hơn thừa số 5)"
]
},
{
"t": "Chủ đề 10. Đồng dư Trung Hoa (điểm 10)",
"l": [
"**Hệ đồng dư:** $x \\equiv a \\pmod m$, $x \\equiv b \\pmod n$ với $\\text{ƯCLN}(m, n) = 1$ có nghiệm duy nhất theo môđun $mn$",
"**Cách tìm:** viết $x = a + mk$, thay vào điều kiện thứ hai để tìm $k$; nghiệm tổng quát $x = x_0 + mn \\cdot t$",
"**Mẹo cùng số dư âm:** $x$ chia $3, 4, 5$ đều thiếu 1 thì $x + 1$ chia hết cho $\\text{BCNN}(3, 4, 5) = 60$"
]
}
]
},
"hsg|1": {
"ten": "HSG THPT – Đại số và Tổ hợp",
"sgk": "Bồi dưỡng HSG Toán THPT – nền tảng Toán 10–12 Kết nối tri thức",
"bai": [
{
"t": "Chủ đề 1. Định lí Viète",
"l": [
"**Định lí:** $ax^2 + bx + c = 0$ $(a \\ne 0)$ có hai nghiệm $x_1, x_2$ thì $S = x_1 + x_2 = -\\dfrac ba$, $\\ P = x_1x_2 = \\dfrac ca$",
"**Biểu thức đối xứng:** $x_1^2 + x_2^2 = S^2 - 2P$; $\\ x_1^3 + x_2^3 = S^3 - 3PS$; $\\ (x_1 - x_2)^2 = S^2 - 4P$; $\\ \\dfrac1{x_1} + \\dfrac1{x_2} = \\dfrac SP$",
"**Điều kiện có nghiệm:** $\\Delta = b^2 - 4ac \\ge 0$; hai nghiệm trái dấu khi $ac < 0$; cùng dương khi $\\Delta \\ge 0$, $S > 0$, $P > 0$",
"**Viète bậc ba** (mở rộng): $x_1 + x_2 + x_3 = -\\dfrac ba$, $x_1x_2 + x_2x_3 + x_3x_1 = \\dfrac ca$, $x_1x_2x_3 = -\\dfrac da$"
]
},
{
"t": "Chủ đề 2. Bất đẳng thức AM-GM (Cô-si)",
"l": [
"**Hai số:** $a, b \\ge 0$ thì $a + b \\ge 2\\sqrt{ab}$; dấu bằng khi $a = b$",
"**$n$ số:** $\\dfrac{a_1 + \\dots + a_n}{n} \\ge \\sqrt[n]{a_1 \\cdots a_n}$ $(a_i \\ge 0)$; dấu bằng khi các số bằng nhau",
"**Hệ quả:** tổng không đổi thì tích lớn nhất khi các số bằng nhau; tích không đổi thì tổng nhỏ nhất khi các số bằng nhau",
"**Bunhiacopxki** (mở rộng): $(a^2 + b^2)(x^2 + y^2) \\ge (ax + by)^2$; dấu bằng khi $\\dfrac ax = \\dfrac by$",
"**Kĩ thuật:** chọn điểm rơi (dự đoán dấu bằng) rồi tách, ghép hạng tử cho phù hợp"
]
},
{
"t": "Chủ đề 3. Hệ phương trình đối xứng",
"l": [
"**Hệ đối xứng loại I:** đổi vai trò $x, y$ thì mỗi phương trình không đổi; đặt $S = x + y$, $P = xy$ (điều kiện $S^2 \\ge 4P$)",
"**Sau khi tìm $S, P$:** $x, y$ là nghiệm của $t^2 - St + P = 0$",
"**Hệ đối xứng loại II:** đổi $x, y$ thì hai phương trình đổi cho nhau; trừ vế theo vế được $(x - y) \\cdot A = 0$"
]
},
{
"t": "Chủ đề 4. Tổ hợp có điều kiện",
"l": [
"**Quy tắc cộng, quy tắc nhân:** chia trường hợp thì cộng; chia công đoạn thì nhân",
"**Hoán vị** $P_n = n!$; **chỉnh hợp** $A_n^k = \\dfrac{n!}{(n - k)!}$ (có thứ tự); **tổ hợp** $C_n^k = \\dfrac{n!}{k!(n - k)!}$ (không thứ tự)",
"**Tính chất:** $C_n^k = C_n^{n - k}$; $\\ C_n^k + C_n^{k + 1} = C_{n + 1}^{k + 1}$",
"**“Ít nhất một”:** lấy tổng số cách trừ số cách **không có** phần tử đó (dùng phần bù)"
]
},
{
"t": "Chủ đề 5. Lập số",
"l": [
"**Chữ số đầu khác 0:** lập số có chữ số 0 thì xét vị trí đầu trước (hoặc lấy tất cả trừ trường hợp số 0 đứng đầu)",
"**Số chẵn, chia hết cho 5:** chọn chữ số tận cùng trước, chia trường hợp tận cùng là 0 và khác 0",
"**Chia hết cho 3:** chọn bộ chữ số có tổng chia hết cho 3 rồi mới xếp"
]
},
{
"t": "Chủ đề 6. Nhị thức Newton",
"l": [
"**Công thức:** $(a + b)^n = \\sum\\limits_{k=0}^{n} C_n^k a^{n-k} b^k$; số hạng tổng quát $T_{k+1} = C_n^k a^{n-k} b^k$",
"**Tổng hệ số:** thay $a = b = 1$: $\\sum\\limits_{k=0}^{n} C_n^k = 2^n$; thay $x = 1$ vào khai triển để được tổng các hệ số",
"**Tìm hệ số của $x^m$:** viết số hạng tổng quát, gom số mũ của $x$ rồi cho bằng $m$ để tìm $k$"
]
},
{
"t": "Chủ đề 7. Chia kẹo Euler",
"l": [
"**Nghiệm nguyên dương** của $x_1 + x_2 + \\dots + x_k = n$: có $C_{n - 1}^{k - 1}$ nghiệm",
"**Nghiệm tự nhiên** (cho phép bằng 0): có $C_{n + k - 1}^{k - 1}$ nghiệm",
"**Có điều kiện $x_i \\ge a_i$:** đặt $y_i = x_i - a_i \\ge 0$ để đưa về bài toán nghiệm tự nhiên"
]
},
{
"t": "Chủ đề 8. Phương trình hàm",
"l": [
"**Thế giá trị đặc biệt:** thay $x = 0$, $x = 1$, $y = x$, $y = -x$, … để tìm $f(0)$, $f(1)$ và tính chất của $f$",
"**Đổi biến:** đặt $t = $ biểu thức trong $f$ để tìm $f(t)$; với $f(x) + af\\left(\\dfrac1x\\right) = g(x)$ thì thay $x$ bởi $\\dfrac1x$ được hệ hai phương trình",
"**Kiểm tra lại:** hàm tìm được phải thoả mãn điều kiện của đề bài"
]
},
{
"t": "Chủ đề 9. Tổng sai phân (tổng triệt tiêu)",
"l": [
"**Tách phân số:** $\\dfrac1{k(k + 1)} = \\dfrac1k - \\dfrac1{k + 1}$; $\\ \\dfrac1{k(k + d)} = \\dfrac1d\\left(\\dfrac1k - \\dfrac1{k + d}\\right)$",
"**Tổng triệt tiêu:** $\\sum\\limits_{k=1}^{n}\\left[f(k) - f(k + 1)\\right] = f(1) - f(n + 1)$",
"**Tổng quen thuộc:** $1 + 2 + \\dots + n = \\dfrac{n(n + 1)}{2}$; $\\ 1^2 + 2^2 + \\dots + n^2 = \\dfrac{n(n + 1)(2n + 1)}{6}$; $\\ 1^3 + \\dots + n^3 = \\left[\\dfrac{n(n + 1)}{2}\\right]^2$"
]
},
{
"t": "Chủ đề 10. Nguyên lí Dirichlet và tổ hợp nâng cao (điểm 10)",
"l": [
"**Nguyên lí Dirichlet:** nhốt $n + 1$ con thỏ vào $n$ cái lồng thì có lồng chứa ít nhất 2 con; tổng quát: $m$ vật vào $n$ hộp thì có hộp chứa ít nhất $\\left\\lceil\\dfrac mn\\right\\rceil$ vật",
"**Chọn “lồng”:** theo số dư, theo cặp có tổng (hiệu) đặc biệt, theo màu, theo vùng hình học",
"**Bao hàm – loại trừ:** $|A \\cup B \\cup C| = \\sum|A| - \\sum|A \\cap B| + |A \\cap B \\cap C|$"
]
}
]
},
"dgnl|0": {
"ten": "HSA – Toán và xử lí số liệu (ĐHQG Hà Nội)",
"sgk": "Kiến thức THPT (Kết nối tri thức) dùng trong đề đánh giá năng lực HSA",
"bai": [
{
"t": "Chủ đề 1. Phần trăm",
"l": [
"**Tăng $a\\%$:** nhân với $(1 + a\\%)$; giảm $a\\%$: nhân với $(1 - a\\%)$",
"**Tăng rồi giảm:** tăng $a\\%$ rồi giảm $b\\%$ thì nhân $(1 + a\\%)(1 - b\\%)$ – **không** cộng trừ phần trăm",
"**Tìm giá gốc:** sau khi tăng $a\\%$ được $B$ thì giá gốc $= \\dfrac{B}{1 + a\\%}$",
"**Tỉ lệ phần trăm của $A$ so với $B$:** $\\dfrac AB \\cdot 100\\%$"
]
},
{
"t": "Chủ đề 2. Lãi đơn, lãi kép",
"l": [
"**Lãi đơn:** tiền lãi $= A \\cdot r \\cdot n$; tổng sau $n$ kì $= A(1 + nr)$",
"**Lãi kép:** $T_n = A(1 + r)^n$; số kì cần gửi: $n = \\log_{1 + r}\\dfrac{T}{A}$",
"**Gửi đều mỗi kì $a$ đồng** (đầu kì, mở rộng): $T_n = \\dfrac{a(1 + r)\\left[(1 + r)^n - 1\\right]}{r}$"
]
},
{
"t": "Chủ đề 3. Chuyển động",
"l": [
"**Cơ bản:** $s = v \\cdot t$; vận tốc trung bình $= \\dfrac{\\text{tổng quãng đường}}{\\text{tổng thời gian}}$",
"**Ngược chiều gặp nhau:** $t = \\dfrac{S}{v_1 + v_2}$; **cùng chiều đuổi kịp:** $t = \\dfrac{S}{v_1 - v_2}$ $(v_1 > v_2)$",
"**Trên dòng nước:** xuôi dòng $v + v_n$, ngược dòng $v - v_n$"
]
},
{
"t": "Chủ đề 4. Năng suất, công việc chung",
"l": [
"**Năng suất:** làm xong một việc trong $a$ giờ thì 1 giờ làm được $\\dfrac1a$ công việc",
"**Làm chung:** năng suất chung $\\dfrac1a + \\dfrac1b$; thời gian làm chung $= \\dfrac{ab}{a + b}$"
]
},
{
"t": "Chủ đề 5. Số trung bình cộng",
"l": [
"**Trung bình cộng:** $\\overline x = \\dfrac{x_1 + x_2 + \\dots + x_n}{n}$; có tần số: $\\overline x = \\dfrac{n_1x_1 + \\dots + n_kx_k}{n}$",
"**Thêm, bớt phần tử:** tổng mới $=$ trung bình mới $\\cdot$ số phần tử mới",
"**Mẫu ghép nhóm:** dùng giá trị đại diện (trung điểm) của mỗi nhóm"
]
},
{
"t": "Chủ đề 6. Trung vị, mốt",
"l": [
"**Trung vị:** sắp xếp mẫu tăng dần; $n$ lẻ thì là số ở giữa; $n$ chẵn thì là trung bình cộng hai số ở giữa",
"**Mốt:** giá trị có tần số lớn nhất (có thể có nhiều mốt)",
"**Khoảng biến thiên:** $R = x_{\\max} - x_{\\min}$; khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$"
]
},
{
"t": "Chủ đề 7. Xác suất",
"l": [
"**Xác suất cổ điển:** $P(A) = \\dfrac{n(A)}{n(\\Omega)}$; $\\ 0 \\le P(A) \\le 1$",
"**Biến cố đối:** $P(\\overline A) = 1 - P(A)$ – dùng cho “ít nhất một”",
"**Độc lập:** $P(AB) = P(A) \\cdot P(B)$; **xung khắc:** $P(A \\cup B) = P(A) + P(B)$"
]
},
{
"t": "Chủ đề 8. Dãy số theo quy luật",
"l": [
"**Cấp số cộng:** $u_n = u_1 + (n - 1)d$, $S_n = \\dfrac{n(u_1 + u_n)}{2}$",
"**Cấp số nhân:** $u_n = u_1q^{n-1}$, $S_n = \\dfrac{u_1(1 - q^n)}{1 - q}$",
"**Tìm quy luật:** xét hiệu hoặc thương các số hạng liên tiếp; hiệu không đổi thì là cấp số cộng, thương không đổi thì là cấp số nhân"
]
},
{
"t": "Chủ đề 9. Hỗn hợp, nồng độ",
"l": [
"**Nồng độ phần trăm:** $C\\% = \\dfrac{m_{\\text{chất tan}}}{m_{\\text{dung dịch}}} \\cdot 100\\%$",
"**Pha trộn:** khối lượng chất tan được bảo toàn: $m_1C_1 + m_2C_2 = (m_1 + m_2)C$"
]
},
{
"t": "Chủ đề 10. Tối ưu thực tế (điểm 10)",
"l": [
"**Lập hàm:** chọn ẩn và điều kiện, biểu diễn đại lượng cần tối ưu thành hàm một biến",
"**Tìm cực trị:** dùng đạo hàm hoặc bất đẳng thức AM-GM; với hàm bậc hai $ax^2 + bx + c$ đạt cực trị tại $x = -\\dfrac b{2a}$",
"**Hay gặp:** chu vi không đổi thì diện tích hình chữ nhật lớn nhất khi là hình vuông; doanh thu $x(c - x)$ lớn nhất tại $x = \\dfrac c2$"
]
}
]
},
"dgnl|1": {
"ten": "TSA – Tư duy toán học (ĐH Bách khoa Hà Nội)",
"sgk": "Kiến thức THPT (Kết nối tri thức) dùng trong đề đánh giá tư duy TSA",
"bai": [
{
"t": "Chủ đề 1. Lôgarit",
"l": [
"**Định nghĩa:** $\\log_a b = \\alpha \\Leftrightarrow a^\\alpha = b$ $(0 < a \\ne 1,\\ b > 0)$",
"**Tính chất:** $\\log_a(bc) = \\log_a b + \\log_a c$; $\\ \\log_a \\dfrac bc = \\log_a b - \\log_a c$; $\\ \\log_a b^\\alpha = \\alpha\\log_a b$; $\\ \\log_{a^n} a^m = \\dfrac mn$",
"**Đổi cơ số:** $\\log_a b = \\dfrac{\\log_c b}{\\log_c a}$; $\\ \\log_a b \\cdot \\log_b c = \\log_a c$"
]
},
{
"t": "Chủ đề 2. Phương trình mũ",
"l": [
"**Cùng cơ số:** $a^{f(x)} = a^{g(x)} \\Leftrightarrow f(x) = g(x)$; $\\ a^{f(x)} = b$ $(b > 0) \\Leftrightarrow f(x) = \\log_a b$",
"**Đặt ẩn phụ:** $t = a^x > 0$ đưa về phương trình bậc hai theo $t$; nhớ loại nghiệm $t \\le 0$"
]
},
{
"t": "Chủ đề 3. Đạo hàm",
"l": [
"**Bảng đạo hàm:** $(x^n)' = nx^{n-1}$; $(\\sin x)' = \\cos x$; $(\\cos x)' = -\\sin x$; $(e^x)' = e^x$; $(\\ln x)' = \\dfrac1x$; $(a^x)' = a^x\\ln a$",
"**Quy tắc:** $(uv)' = u'v + uv'$; $\\ \\left(\\dfrac uv\\right)' = \\dfrac{u'v - uv'}{v^2}$; hàm hợp $[f(u)]' = f'(u) \\cdot u'$",
"**Ý nghĩa:** vận tốc $v(t) = s'(t)$, gia tốc $a(t) = v'(t)$; hệ số góc tiếp tuyến tại $x_0$ là $f'(x_0)$"
]
},
{
"t": "Chủ đề 4. Cực trị",
"l": [
"**Dấu hiệu:** $f'$ đổi dấu từ $+$ sang $-$ qua $x_0$ thì cực đại; từ $-$ sang $+$ thì cực tiểu",
"**Hàm bậc ba** có hai cực trị khi $y' = 0$ có hai nghiệm phân biệt ($\\Delta_{y'} > 0$)"
]
},
{
"t": "Chủ đề 5. Giá trị lớn nhất, nhỏ nhất trên đoạn",
"l": [
"**Trên $[a; b]$:** tính $f$ tại hai đầu mút và tại các điểm tới hạn trong $(a; b)$ rồi so sánh",
"**Hàm đơn điệu trên $[a; b]$:** giá trị lớn nhất, nhỏ nhất đạt tại hai đầu mút"
]
},
{
"t": "Chủ đề 6. Tích phân",
"l": [
"**Công thức Newton – Leibniz:** $\\int_a^b f(x)\\,dx = F(b) - F(a)$ với $F' = f$",
"**Nguyên hàm cơ bản:** $\\int x^n dx = \\dfrac{x^{n+1}}{n + 1} + C$ $(n \\ne -1)$; $\\int \\dfrac1x dx = \\ln|x| + C$; $\\int e^x dx = e^x + C$",
"**Diện tích hình phẳng:** $S = \\int_a^b |f(x) - g(x)|\\,dx$; quãng đường $s = \\int_{t_1}^{t_2} v(t)\\,dt$"
]
},
{
"t": "Chủ đề 7. Xác suất – biến cố độc lập",
"l": [
"**Độc lập:** $P(AB) = P(A)P(B)$; **ít nhất một lần** trong $n$ lần thử: $P = 1 - (1 - p)^n$",
"**Xác suất có điều kiện:** $P(B \\mid A) = \\dfrac{P(AB)}{P(A)} = \\dfrac{n(A \\cap B)}{n(A)}$",
"**Công thức xác suất toàn phần:** $P(B) = P(A)P(B \\mid A) + P(\\overline A)P(B \\mid \\overline A)$"
]
},
{
"t": "Chủ đề 8. Thể tích",
"l": [
"**Khối chóp:** $V = \\dfrac13 Bh$; **khối lăng trụ:** $V = Bh$; **khối hộp chữ nhật:** $V = abc$",
"**Khối trụ:** $V = \\pi r^2h$; **khối nón:** $V = \\dfrac13\\pi r^2h$; **khối cầu:** $V = \\dfrac43\\pi R^3$"
]
},
{
"t": "Chủ đề 9. Tăng trưởng",
"l": [
"**Tăng trưởng mũ:** $S = Ae^{rt}$; lãi kép $T = A(1 + r)^n$",
"**Thời gian gấp đôi:** $t = \\dfrac{\\ln 2}{r}$ (với $S = Ae^{rt}$)"
]
},
{
"t": "Chủ đề 10. Tối ưu (điểm 10)",
"l": [
"**Hộp không nắp** từ tấm vuông cạnh $a$: cắt góc $x$ thì $V = x(a - 2x)^2$ lớn nhất khi $x = \\dfrac a6$",
"**Quy trình:** chọn ẩn, lập hàm, tìm điều kiện, đạo hàm, lập bảng biến thiên, kết luận"
]
}
]
},
"dgnl|2": {
"ten": "V-ACT – ĐGNL ĐHQG TP.HCM (phần Toán học)",
"sgk": "Kiến thức THPT (Kết nối tri thức) dùng trong đề đánh giá năng lực V-ACT",
"bai": [
{
"t": "Chủ đề 1. Tập hợp – mệnh đề",
"l": [
"**Hợp hai tập:** $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$; số phần tử không thuộc $A$, $B$: $n - n(A \\cup B)$",
"**Giao khoảng:** biểu diễn trên trục số; đầu trái lấy số lớn hơn, đầu phải lấy số nhỏ hơn; ngoặc vuông lấy, ngoặc tròn không lấy",
"**Mệnh đề “$\\forall x, f(x) > 0$”** với $f$ là tam thức bậc hai, $a > 0$: đúng khi $\\Delta < 0$",
"**Số tập con $k$ phần tử** của tập $n$ phần tử: $C_n^k$; tổng số tập con: $2^n$"
]
},
{
"t": "Chủ đề 2. Dãy số – cấp số",
"l": [
"**Cấp số cộng:** $u_n = u_1 + (n - 1)d$; $u_q - u_p = (q - p)d$; $S_n = \\dfrac{n(u_1 + u_n)}{2}$",
"**Cấp số nhân:** $u_n = u_1q^{n-1}$; $S_n = \\dfrac{u_1(q^n - 1)}{q - 1}$ $(q \\ne 1)$"
]
},
{
"t": "Chủ đề 3. Mũ – lôgarit",
"l": [
"**Cùng cơ số:** $a^u = a^v \\Leftrightarrow u = v$; $\\log_a u = \\log_a v \\Leftrightarrow u = v > 0$",
"**Tính chất:** $\\log_a b + \\log_a c = \\log_a(bc)$; $\\log_{a^m} a^n = \\dfrac nm$",
"**Bất phương trình:** $a > 1$ giữ chiều, $0 < a < 1$ đổi chiều; $x^2 \\le c \\Leftrightarrow -\\sqrt c \\le x \\le \\sqrt c$",
"**Luôn đặt điều kiện** biểu thức trong lôgarit dương rồi đối chiếu nghiệm"
]
},
{
"t": "Chủ đề 4. Đạo hàm – tiếp tuyến",
"l": [
"**Bảng đạo hàm:** $(x^n)' = nx^{n-1}$; $(u^n)' = nu^{n-1}u'$; $(e^x)' = e^x$",
"**Tiếp tuyến tại $x_0$:** $y = f'(x_0)(x - x_0) + f(x_0)$; hệ số góc $k = f'(x_0)$",
"**Chuyển động:** $v(t) = s'(t)$; $a(t) = v'(t) = s''(t)$"
]
},
{
"t": "Chủ đề 5. Đơn điệu – cực trị – GTLN, GTNN",
"l": [
"**Bậc ba đồng biến trên $\\mathbb R$** $(a > 0)$: $y' \\ge 0$ với mọi $x$, tức $\\Delta'_{y'} \\le 0$",
"**Hàm** $y = \\dfrac{ax + b}{cx + d}$: $y' = \\dfrac{ad - bc}{(cx + d)^2}$; đồng biến trên từng khoảng khi $ad - bc > 0$",
"**Cực trị:** $f'$ đổi dấu $-$ sang $+$ là cực tiểu, $+$ sang $-$ là cực đại",
"**GTLN, GTNN trên đoạn:** so sánh giá trị tại hai đầu mút và tại các điểm $f' = 0$ trong đoạn"
]
},
{
"t": "Chủ đề 6. Tích phân – ứng dụng",
"l": [
"**Newton – Leibniz:** $\\int_a^b f(x)dx = F(b) - F(a)$; $\\int e^x dx = e^x + C$; $e^{\\ln m} = m$",
"**Diện tích:** $S = \\int_a^b |f(x) - g(x)|dx$; giữa $y = ax^2$ và $y = mx$: $S = \\dfrac{m^3}{6a^2}$",
"**Thể tích khối tròn xoay quanh $Ox$:** $V = \\pi\\int_a^b f^2(x)dx$"
]
},
{
"t": "Chủ đề 7. Tổ hợp – xác suất",
"l": [
"**Hoán vị** $n!$; **chỉnh hợp** $A_n^k$ (có thứ tự); **tổ hợp** $C_n^k$ (không thứ tự)",
"**Đứng cạnh nhau:** gộp thành một khối, xếp các khối rồi nhân số cách xếp trong khối",
"**Xác suất:** $P(A) = \\dfrac{n(A)}{n(\\Omega)}$; “ít nhất một” dùng $P(A) = 1 - P(\\overline A)$"
]
},
{
"t": "Chủ đề 8. Toạ độ phẳng và không gian",
"l": [
"**Khoảng cách điểm – mặt phẳng:** $d = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}$",
"**Diện tích tam giác** (Oxy): $S = \\dfrac12|a_1b_2 - a_2b_1|$ với $\\overrightarrow{AB} = (a_1; a_2)$, $\\overrightarrow{AC} = (b_1; b_2)$",
"**Trọng tâm:** $x_G = \\dfrac{x_A + x_B + x_C}{3}$ (tương tự $y$, $z$)",
"**Mặt cầu** $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$: tâm $I(a; b; c)$, $R = \\sqrt{a^2 + b^2 + c^2 - d}$"
]
},
{
"t": "Chủ đề 9. Thống kê",
"l": [
"**Số trung bình** $\\overline x = \\dfrac{x_1 + \\dots + x_n}{n}$; **phương sai** $s^2 = \\dfrac{1}{n}\\sum(x_i - \\overline x)^2$",
"**Trung vị:** sắp xếp tăng dần; $n$ chẵn lấy trung bình hai số ở giữa",
"**Khoảng biến thiên:** $R = x_{\\max} - x_{\\min}$"
]
},
{
"t": "Chủ đề 10. Vận dụng cao",
"l": [
"**Rào sát bờ sông** với $L$ mét lưới: diện tích lớn nhất $\\dfrac{L^2}{8}$ (cạnh song song bờ gấp đôi cạnh vuông góc)",
"**$f(x) = m$ có 3 nghiệm** (bậc ba có hai cực trị): $y_{\\text{CT}} < m < y_{\\text{CĐ}}$",
"**Lãi kép gấp đôi:** $(1 + r)^n \\ge 2 \\Leftrightarrow n \\ge \\log_{1 + r} 2$ (làm tròn lên)",
"**Hộp không nắp đáy vuông thể tích $V$:** $S(x) = x^2 + \\dfrac{4V}{x}$ nhỏ nhất khi $x^3 = 2V$"
]
}
]
},
"dgnl|3": {
"ten": "SPT – ĐGNL ĐHSP Hà Nội (môn Toán)",
"sgk": "Kiến thức THCS – THPT (Kết nối tri thức) dùng trong đề SPT; cảnh giới 7–10 là phần tự luận (điền đáp số)",
"bai": [
{
"t": "📝 Lưu ý phần tự luận",
"l": [
"**Cảnh giới 7 – 10 là tự luận:** trong game em chỉ điền đáp số; em hãy làm lại **lời giải tự luận đầy đủ ra vở** (đặt điều kiện, lập luận, kết luận) như khi thi thật"
]
},
{
"t": "Chủ đề 1. Hàm số bậc nhất, bậc hai",
"l": [
"**Hệ số góc** qua $A, B$: $a = \\dfrac{y_B - y_A}{x_B - x_A}$; song song khi $a = a'$, $b \\ne b'$",
"**Điểm thuộc đồ thị** $y = f(x)$ khi $y_0 = f(x_0)$",
"**Đỉnh parabol** $y = ax^2 + bx + c$: $x_I = -\\dfrac{b}{2a}$, $y_I = f(x_I) = -\\dfrac{\\Delta}{4a}$"
]
},
{
"t": "Chủ đề 2. Bất phương trình, hệ phương trình",
"l": [
"**Dấu tam thức** ($a > 0$): âm giữa hai nghiệm, dương ngoài hai nghiệm",
"**Phương pháp thế, cộng đại số** cho hệ bậc nhất hai ẩn",
"**$\\sqrt A$ xác định** khi $A \\ge 0$; $|A| = b$ $(b > 0)$ khi $A = \\pm b$"
]
},
{
"t": "Chủ đề 3. Lượng giác",
"l": [
"**Hệ thức:** $1 + \\tan^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$; $\\sin^2\\alpha + \\cos^2\\alpha = 1$; $\\cos 2a = 1 - 2\\sin^2a$",
"**Góc liên quan:** cos đối, sin bù, phụ chéo, hơn kém $\\pi$ tang côtang",
"**Phương trình:** $\\sin x = \\sin\\alpha$: $x = \\alpha + k2\\pi$ hoặc $x = \\pi - \\alpha + k2\\pi$; $\\cos x = 0 \\Leftrightarrow x = \\dfrac\\pi2 + k\\pi$"
]
},
{
"t": "Chủ đề 4. Vectơ – toạ độ",
"l": [
"**Tích vô hướng:** $\\vec u \\cdot \\vec v = xx' + yy'$; $\\vec u \\perp \\vec v \\Leftrightarrow xx' + yy' = 0$",
"**Độ dài:** $|\\vec u| = \\sqrt{x^2 + y^2}$; $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$"
]
},
{
"t": "Chủ đề 5. Tổ hợp",
"l": [
"**$A_n^k$** khi có phân biệt vai trò (chức vụ, thứ tự); **$C_n^k$** khi chọn nhóm như nhau",
"**Nhị thức Newton:** số hạng tổng quát $C_n^k a^k b^{n-k}$",
"**Lập số chẵn có chữ số 0:** tách trường hợp tận cùng là 0 và tận cùng chẵn khác 0"
]
},
{
"t": "Chủ đề 6. Xác suất",
"l": [
"**Cổ điển:** $P = \\dfrac{n(A)}{n(\\Omega)}$; gieo hai xúc xắc: $n(\\Omega) = 36$",
"**Độc lập:** $P(AB) = P(A)P(B)$; bội của $a$ hoặc $b$: $\\left[\\dfrac Na\\right] + \\left[\\dfrac Nb\\right] - \\left[\\dfrac N{ab}\\right]$"
]
},
{
"t": "Chủ đề 7. Tự luận – phương trình",
"l": [
"**$\\sqrt A = B$** $\\Leftrightarrow B \\ge 0$ và $A = B^2$; giải xong phải đối chiếu điều kiện",
"**Phương trình trùng phương:** đặt $t = x^2 \\ge 0$",
"**GTNN** của $x^2 + y^2$ khi $x + y = s$: bằng $\\dfrac{s^2}{2}$ tại $x = y$"
]
},
{
"t": "Chủ đề 8. Tự luận – lập phương trình, hình học",
"l": [
"**Chuyển động:** thời gian $= \\dfrac{S}{v}$; lập phương trình theo hiệu thời gian",
"**Năng suất:** $\\dfrac1x + \\dfrac1y = \\dfrac1t$ khi hai vòi (hai người) cùng làm",
"**Tam giác vuông:** $AH^2 = HB \\cdot HC$; bán kính nội tiếp $r = \\dfrac Sp = \\dfrac{AB + AC - BC}{2}$"
]
},
{
"t": "Chủ đề 9. Tự luận – tham số, Viète",
"l": [
"**Tiếp xúc:** đường thẳng tiếp xúc parabol khi phương trình hoành độ giao điểm có $\\Delta = 0$",
"**Viète:** $S = -\\dfrac ba$, $P = \\dfrac ca$; $x_1^2 + x_2^2 = S^2 - 2P$; luôn kiểm tra $\\Delta \\ge 0$"
]
},
{
"t": "Chủ đề 10. Tự luận – vận dụng cao",
"l": [
"**AM-GM:** $a + b \\ge 2\\sqrt{ab}$, $ab \\le \\dfrac{(a + b)^2}{4}$; dấu bằng khi $a = b$",
"**$x^2 + y^2 + xy$** với $x + y = s$: nhỏ nhất bằng $\\dfrac{3s^2}{4}$",
"**Hình chữ nhật nội tiếp nửa đường tròn** bán kính $R$: diện tích lớn nhất $R^2$; **hộp từ tấm vuông cạnh $a$:** cắt góc $x = \\dfrac a6$"
]
}
]
},
"4|0": {
"ten": "Chủ đề 1. Ôn tập và bổ sung",
"sgk": "Toán 4 – Kết nối tri thức với cuộc sống, tập một",
"bai": [
{
"t": "Bài 1. Ôn tập các số đến 100 000",
"l": [
"**Các hàng:** số có năm chữ số gồm các hàng **chục nghìn, nghìn, trăm, chục, đơn vị** (đọc, viết từ trái sang phải)",
"**Quan hệ giữa các hàng:** 10 đơn vị = 1 chục; 10 chục = 1 trăm; 10 trăm = 1 nghìn; 10 nghìn = 1 chục nghìn; 10 chục nghìn = 100 000",
"**Giá trị của chữ số** = chữ số đó × giá trị của hàng. Ví dụ trong $45\\,307$: chữ số 5 có giá trị $5 \\times 1\\,000 = 5\\,000$",
"**Viết số thành tổng:** $45\\,307 = 40\\,000 + 5\\,000 + 300 + 7$",
"**So sánh:** số nào có nhiều chữ số hơn thì lớn hơn; nếu cùng số chữ số thì so sánh từng hàng **từ trái sang phải**",
"**Làm tròn số:** xét chữ số ngay bên phải hàng cần làm tròn – bé hơn 5 thì làm tròn **xuống**, từ 5 trở lên thì làm tròn **lên**; các chữ số bên phải đổi thành 0",
"**Số liền trước, liền sau:** số liền sau = số đó + 1; số liền trước = số đó − 1"
]
},
{
"t": "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
"l": [
"**Cộng, trừ:** đặt tính thẳng cột (hàng đơn vị thẳng hàng đơn vị…), tính từ **phải sang trái**, nhớ hoặc mượn sang hàng bên trái",
"**Nhân với số có một chữ số:** nhân lần lượt từ hàng đơn vị; **chia:** chia lần lượt từ hàng cao nhất bên trái",
"**Thứ tự thực hiện:** có ngoặc thì tính **trong ngoặc trước**; không có ngoặc thì **nhân, chia trước – cộng, trừ sau**; chỉ có cộng, trừ (hoặc nhân, chia) thì tính từ trái sang phải",
"**Tìm thành phần chưa biết:** số hạng = tổng − số hạng kia; số bị trừ = hiệu + số trừ; số trừ = số bị trừ − hiệu; thừa số = tích : thừa số kia; số bị chia = thương × số chia; số chia = số bị chia : thương",
"**Thử lại:** lấy kết quả của phép trừ cộng số trừ; lấy thương nhân số chia"
]
},
{
"t": "Bài 3. Số chẵn, số lẻ",
"l": [
"**Số chẵn:** các số có chữ số tận cùng là $0; 2; 4; 6; 8$ (chia hết cho 2)",
"**Số lẻ:** các số có chữ số tận cùng là $1; 3; 5; 7; 9$",
"**Hai số chẵn (hoặc hai số lẻ) liên tiếp** hơn kém nhau 2 đơn vị; hai số tự nhiên liên tiếp thì có một số chẵn, một số lẻ",
"**Đếm số chẵn (lẻ) từ a đến b:** (số cuối − số đầu) : 2 + 1"
]
},
{
"t": "Bài 4. Biểu thức chứa chữ",
"l": [
"**Biểu thức chứa chữ:** gồm số, dấu phép tính và chữ. Ví dụ: $2 + a$ (chứa một chữ), $(a + b) \\times 2$ (chứa hai chữ), $a + b + c$ (chứa ba chữ)",
"**Giá trị của biểu thức chứa chữ:** mỗi lần thay chữ bằng số, ta tính được một giá trị của biểu thức",
"**Chu vi hình vuông** cạnh $a$: $P = a \\times 4$",
"**Chu vi hình chữ nhật** chiều dài $a$, chiều rộng $b$ (cùng đơn vị đo): $P = (a + b) \\times 2$",
"**Chu vi hình tam giác** có độ dài ba cạnh $a, b, c$: $P = a + b + c$"
]
},
{
"t": "Bài 5. Giải bài toán có ba bước tính",
"l": [
"**Các bước giải:** đọc kĩ đề → tóm tắt (bằng sơ đồ đoạn thẳng) → tìm các số trung gian → trả lời câu hỏi → viết đáp số",
"**Nhiều hơn** thì làm phép **cộng**; **ít hơn** thì làm phép **trừ**; **gấp lên** nhiều lần thì **nhân**; **giảm đi** nhiều lần thì **chia**",
"**Bài toán ba bước tính:** thường phải tìm lần lượt hai số trung gian rồi mới tìm được kết quả (ví dụ: đội Hai → đội Ba → cả ba đội)"
]
},
{
"t": "⭐ Hay dùng khi làm bài",
"l": [
"**Giá trị chữ số** = chữ số × giá trị hàng; viết số thành tổng các chục nghìn, nghìn, trăm, chục, đơn vị",
"**Số lớn nhất / bé nhất** có k chữ số: toàn chữ số 9 / chữ số 1 rồi toàn chữ số 0; lập số lớn nhất từ các chữ số: xếp chữ số **giảm dần** (chữ số 0 không đứng đầu)",
"**Số các số cách đều** = (số cuối − số đầu) : khoảng cách + 1",
"**Tổng dãy số cách đều** = (số đầu + số cuối) × số các số : 2",
"**Ba số chẵn (lẻ) liên tiếp:** số ở giữa = tổng : 3",
"**Đánh số trang sách:** trang 1–9 dùng 9 chữ số; trang 10–99 dùng 180 chữ số; từ trang 100 mỗi trang dùng 3 chữ số",
"**Tính nhanh:** $a \\times c + b \\times c = (a + b) \\times c$; $m - (n - p) = m - n + p$"
]
}
]
}
};

/* web bản 95 – hệ thống kiến thức các bí cảnh mới */
Object.assign(window.VG_HETHONG = window.VG_HETHONG || {}, {"6|2": {"ten": "Chương III. Số nguyên", "sgk": "Toán 6 – Kết nối tri thức với cuộc sống, tập một", "bai": [{"t": "Bài 13. Tập hợp các số nguyên", "l": ["**Số nguyên âm:** các số $-1; -2; -3; \\dots$ (đọc là “âm 1”, “trừ 1”…); dùng để biểu thị nhiệt độ dưới $0^{\\circ}\\text{C}$, độ cao dưới mực nước biển, số tiền lỗ, nợ, năm trước Công nguyên", "**Tập hợp các số nguyên:** $\\mathbb{Z} = \\{\\dots; -3; -2; -1; 0; 1; 2; 3; \\dots\\}$ gồm các số nguyên âm, số $0$ và các số nguyên dương; $\\mathbb{N} \\subset \\mathbb{Z}$", "**Lưu ý:** số $0$ không phải là số nguyên âm, cũng không phải là số nguyên dương; số nguyên dương có thể viết $+2$ hoặc $2$", "**Trục số:** điểm $0$ là gốc O; chiều từ trái sang phải là chiều dương; các số nguyên dương nằm bên phải điểm $0$, các số nguyên âm nằm bên trái điểm $0$", "**Số đối:** hai điểm nằm về hai phía của điểm $0$ và cách đều điểm $0$ biểu diễn hai số đối nhau; số đối của $a$ là $-a$; số đối của $-a$ là $a$; số đối của $0$ là $0$", "**So sánh:** trên trục số nằm ngang, nếu điểm $a$ nằm bên trái điểm $b$ thì $a < b$", "**Tính chất:** mọi số nguyên âm đều nhỏ hơn $0$ và nhỏ hơn mọi số nguyên dương; nếu $a < b$ và $b < c$ thì $a < c$", "**Hai số nguyên âm:** với $m, n \\in \\mathbb{N}^*$, nếu $m > n$ thì $-m < -n$ (phần số tự nhiên lớn hơn thì số nhỏ hơn)", "**Số liền trước, liền sau:** số liền sau của $a$ là $a + 1$, số liền trước của $a$ là $a - 1$; $-1$ là số nguyên âm lớn nhất"]}, {"t": "Bài 14. Phép cộng và phép trừ số nguyên", "l": ["**Cộng hai số nguyên dương:** như cộng hai số tự nhiên", "**Cộng hai số nguyên âm:** cộng hai số đối của chúng rồi thêm dấu “$-$” đằng trước kết quả: $(-m) + (-n) = -(m + n)$ với $m, n \\in \\mathbb{N}^*$", "**Hai số đối nhau:** có tổng bằng $0$: $a + (-a) = 0$", "**Cộng hai số nguyên khác dấu (không đối nhau):** tìm hiệu hai phần số tự nhiên của chúng (số lớn trừ số nhỏ) rồi đặt trước hiệu tìm được dấu của số có phần số tự nhiên lớn hơn", "**Tính chất của phép cộng:** giao hoán $a + b = b + a$; kết hợp $(a + b) + c = a + (b + c)$; cộng với $0$: $a + 0 = a$; cộng với số đối: $a + (-a) = 0$", "**Phép trừ:** muốn trừ số nguyên $a$ cho số nguyên $b$, ta cộng $a$ với số đối của $b$: $a - b = a + (-b)$; phép trừ số nguyên luôn thực hiện được", "**Lưu ý:** trên trục số, cộng với số dương là đi sang phải, cộng với số âm là đi sang trái"]}, {"t": "Bài 15. Quy tắc dấu ngoặc", "l": ["**Bỏ ngoặc có dấu “$+$” đằng trước:** giữ nguyên dấu của các số hạng trong ngoặc: $a + (b - c) = a + b - c$", "**Bỏ ngoặc có dấu “$-$” đằng trước:** đổi dấu tất cả các số hạng trong ngoặc (“$+$” thành “$-$”, “$-$” thành “$+$”): $a - (b - c + d) = a - b + c - d$", "**Tổng đại số:** một dãy phép cộng, trừ các số nguyên; có thể đổi chỗ tuỳ ý các số hạng kèm theo dấu của chúng, hoặc nhóm các số hạng vào trong ngoặc (theo quy tắc dấu ngoặc)", "**Ví dụ:** $(2026 + 79 - 15) - (79 - 15) = 2026 + 79 - 15 - 79 + 15 = 2026$"]}, {"t": "Bài 16. Phép nhân số nguyên", "l": ["**Nhân hai số nguyên khác dấu:** nhân hai phần số tự nhiên của chúng rồi đặt dấu “$-$” trước kết quả: $m \\cdot (-n) = (-m) \\cdot n = -(m \\cdot n)$", "**Nhân hai số nguyên âm:** $(-m) \\cdot (-n) = m \\cdot n$ – tích của hai số nguyên âm là một số nguyên dương", "**Nhân với 0:** $a \\cdot 0 = 0 \\cdot a = 0$", "**Quy tắc dấu:** cùng dấu thì tích dương, khác dấu thì tích âm", "**Tính chất:** giao hoán $a \\cdot b = b \\cdot a$; kết hợp $(a \\cdot b) \\cdot c = a \\cdot (b \\cdot c)$; nhân với 1: $a \\cdot 1 = a$; phân phối $a \\cdot (b + c) = a \\cdot b + a \\cdot c$, $a \\cdot (b - c) = a \\cdot b - a \\cdot c$", "**Tích nhiều thừa số:** có một số chẵn thừa số nguyên âm thì tích mang dấu “$+$”; có một số lẻ thừa số nguyên âm thì tích mang dấu “$-$”; có thừa số bằng $0$ thì tích bằng $0$", "**Lưu ý:** $m \\cdot m \\ge 0$ với mọi số nguyên $m$ (vì $(-m) \\cdot (-m) = m \\cdot m$)"]}, {"t": "Bài 17. Phép chia hết. Ước và bội của một số nguyên", "l": ["**Phép chia hết:** với $a, b \\in \\mathbb{Z}$, $b \\ne 0$, nếu có số nguyên $q$ sao cho $a = b \\cdot q$ thì ta nói $a$ chia hết cho $b$, kí hiệu $a \\vdots b$, và $q$ là thương: $a : b = q$", "**Chia hai số nguyên:** chia hai phần số tự nhiên cho nhau; hai số cùng dấu thì thương mang dấu “$+$”, khác dấu thì thương mang dấu “$-$”", "**Ước và bội:** nếu $a \\vdots b$ thì $a$ là một bội của $b$ và $b$ là một ước của $a$", "**Lưu ý:** nếu $b$ là ước của $a$ thì $-b$ cũng là ước của $a$; số $0$ là bội của mọi số nguyên khác $0$; $1$ và $-1$ là ước của mọi số nguyên", "**Tìm ước của $a$:** tìm các ước dương của phần số tự nhiên của $a$ rồi thêm các số đối của chúng; $a$ có số ước nguyên gấp đôi số ước dương", "**Tìm bội của $b$:** nhân $b$ lần lượt với $0; \\pm 1; \\pm 2; \\dots$", "**Tính chất chia hết của tổng:** nếu $a \\vdots m$ và $b \\vdots m$ thì $(a + b) \\vdots m$ và $(a - b) \\vdots m$"]}, {"t": "⭐ Hay dùng khi làm bài", "l": ["**Đếm số nguyên** từ $p$ đến $q$: $q - p + 1$ (nhớ số $0$); **khoảng cách** hai điểm $a < b$ trên trục số: $b - a$", "**Ghép cặp số đối:** tổng các số nguyên từ $-a$ đến $a$ bằng $0$; tổng tất cả các ước nguyên của một số bằng $0$", "**Tổng xen kẽ:** $1 - 2 + 3 - 4 + \\dots - 2n = -n$; $\\ 1 - 2 + 3 - \\dots + (2n + 1) = n + 1$", "**Tổng dãy cách đều:** $(\\text{số đầu} + \\text{số cuối}) \\cdot \\text{số số hạng} : 2$; số số hạng $= (\\text{cuối} - \\text{đầu}) : \\text{khoảng cách} + 1$", "**Tích bằng 0:** $A \\cdot B = 0$ thì $A = 0$ hoặc $B = 0$; **tích âm** thì hai thừa số trái dấu; **tích dương** thì cùng dấu", "**Chia hết:** $n + a \\vdots n + b$ khi $n + b$ là ước của $a - b$ (vì $n + a = (n + b) + (a - b)$)", "**Đưa về tích:** $xy + qx + py + pq = (x + p)(y + q)$; mỗi ước của vế phải cho một cặp $(x; y)$", "**Giá trị nhỏ nhất:** $(x - a)(x - a) + b \\ge b$, dấu bằng khi $x = a$; giá trị lớn nhất: $c - (x - a)(x - a) \\le c$", "**Thực tế:** giờ nơi khác $=$ giờ Hà Nội $+ (\\text{múi giờ nơi đó} - 7)$; thay đổi trung bình $=$ (giá trị sau $-$ giá trị trước) : số lần"]}]}, "7|2": {"ten": "Chương III. Góc và đường thẳng song song", "sgk": "Toán 7 – Kết nối tri thức với cuộc sống, tập một", "bai": [{"t": "Bài 8. Góc ở vị trí đặc biệt. Tia phân giác của một góc", "l": ["**Hai góc kề nhau:** hai góc có chung một đỉnh, một cạnh chung và hai cạnh còn lại nằm ở hai phía của đường thẳng chứa cạnh chung", "**Hai góc kề bù:** hai góc vừa kề nhau vừa bù nhau (có chung một cạnh, hai cạnh còn lại là hai tia đối nhau)", "**Tính chất:** hai góc kề bù có tổng số đo bằng $180^\\circ$: $\\widehat{xOz} + \\widehat{zOy} = 180^\\circ$", "**Hai góc đối đỉnh:** mỗi cạnh của góc này là tia đối của một cạnh của góc kia; hai đường thẳng cắt nhau tạo thành hai cặp góc đối đỉnh", "**Tính chất:** hai góc đối đỉnh thì bằng nhau: $\\widehat{O_1} = \\widehat{O_3}$, $\\widehat{O_2} = \\widehat{O_4}$ (hai góc bằng nhau chưa chắc đối đỉnh)", "**Tia phân giác:** tia $Ot$ nằm trong $\\widehat{xOy}$ và tạo với hai cạnh hai góc bằng nhau: $\\widehat{xOt} = \\widehat{tOy} = \\dfrac{1}{2}\\widehat{xOy}$", "**Vẽ tia phân giác:** dùng thước đo góc (đo góc, chia đôi, đánh dấu vạch) hoặc gấp giấy; mỗi góc (khác góc bẹt) có đúng một tia phân giác", "**Đường phân giác:** đường thẳng chứa tia phân giác của một góc là đường phân giác của góc đó", "**Cộng góc:** tia $Oz$ nằm giữa $Ox$, $Oy$ thì $\\widehat{xOz} + \\widehat{zOy} = \\widehat{xOy}$"]}, {"t": "Bài 9. Hai đường thẳng song song và dấu hiệu nhận biết", "l": ["**Các góc tạo bởi một đường thẳng cắt hai đường thẳng:** đường thẳng $c$ cắt $a$, $b$ tại $A$, $B$ tạo thành 8 góc $\\widehat{A_1}, \\dots, \\widehat{A_4}$, $\\widehat{B_1}, \\dots, \\widehat{B_4}$", "**Cặp góc so le trong:** hai góc nằm giữa $a$, $b$ và ở hai phía của $c$, ví dụ $\\widehat{A_3}$ và $\\widehat{B_1}$; $\\widehat{A_4}$ và $\\widehat{B_2}$", "**Cặp góc đồng vị:** hai góc ở cùng vị trí tương ứng tại hai giao điểm, ví dụ $\\widehat{A_1}$ và $\\widehat{B_1}$ (có 4 cặp)", "**Hai đường thẳng song song:** hai đường thẳng không có điểm chung; kí hiệu $a \\mathbin{//} b$", "**Dấu hiệu nhận biết:** nếu đường thẳng $c$ cắt hai đường thẳng $a$, $b$ và trong các góc tạo thành có một cặp góc so le trong bằng nhau (hoặc một cặp góc đồng vị bằng nhau) thì $a \\mathbin{//} b$", "**Hệ quả:** hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì song song với nhau: $a \\perp c,\\ b \\perp c$ thì $a \\mathbin{//} b$", "**Vẽ đường thẳng song song:** dùng góc so le trong hoặc đồng vị bằng nhau (thước đo góc), hoặc dùng ê ke (hai góc vuông)"]}, {"t": "Bài 10. Tiên đề Euclid. Tính chất của hai đường thẳng song song", "l": ["**Tiên đề Euclid:** qua một điểm ở ngoài một đường thẳng, chỉ có một đường thẳng song song với đường thẳng đó", "**Hệ quả:** nếu $a \\mathbin{//} b$ và đường thẳng $c$ cắt $a$ thì $c$ cũng cắt $b$", "**Hệ quả:** hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì song song với nhau: $a \\mathbin{//} c,\\ b \\mathbin{//} c$ thì $a \\mathbin{//} b$", "**Tính chất:** nếu một đường thẳng cắt hai đường thẳng song song thì hai góc so le trong bằng nhau và hai góc đồng vị bằng nhau", "**Hệ quả:** khi $a \\mathbin{//} b$, hai góc trong cùng phía (nằm giữa $a$, $b$, cùng phía với cát tuyến) bù nhau", "**Tính chất:** nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó cũng vuông góc với đường thẳng kia: $a \\mathbin{//} b,\\ c \\perp a$ thì $c \\perp b$"]}, {"t": "Bài 11. Định lí và chứng minh định lí", "l": ["**Định lí:** một khẳng định được suy ra từ những khẳng định đúng đã biết; thường phát biểu dạng “Nếu … thì …”", "**Giả thiết (GT):** phần nằm giữa “Nếu” và “thì” – điều đã cho; **Kết luận (KL):** phần sau “thì” – điều phải suy ra", "**Chứng minh định lí:** dùng lập luận để từ giả thiết và các khẳng định đúng đã biết suy ra kết luận; mỗi bước đều có căn cứ", "**Ví dụ:** định lí “Hai góc đối đỉnh thì bằng nhau” có GT: $\\widehat{O_1}$ và $\\widehat{O_3}$ đối đỉnh; KL: $\\widehat{O_1} = \\widehat{O_3}$ (chứng minh nhờ góc $\\widehat{O_2}$ kề bù với cả hai)", "**Lưu ý:** chỉ ra một trường hợp sai là đủ để khẳng định một mệnh đề là sai"]}, {"t": "⭐ Hay dùng khi làm bài", "l": ["**Đánh số góc:** khi $a \\mathbin{//} b$, các góc số lẻ bằng nhau, các góc số chẵn bằng nhau và góc lẻ $+$ góc chẵn $= 180^\\circ$", "**Tổng – tỉ, tổng – hiệu:** hai góc kề bù tỉ số $m : n$ thì mỗi phần bằng $180^\\circ : (m + n)$; biết hiệu $d$ thì góc lớn $= (180^\\circ + d) : 2$", "**Góc gãy (đỉnh $O$ nằm giữa $a \\mathbin{//} b$):** kẻ $Ot \\mathbin{//} a$ thì $\\widehat{AOB} = \\widehat{MAO} + \\widehat{NBO}$; đỉnh nằm ngoài dải thì $\\widehat{AOB}$ bằng hiệu hai góc", "**Hai tia phân giác:** của hai góc kề bù thì vuông góc; của hai góc trong cùng phía thì vuông góc; của hai góc so le trong (hoặc đồng vị) thì song song", "**Góc có cạnh tương ứng song song:** cùng hướng (hoặc cả hai cặp ngược hướng) thì bằng nhau; một cặp ngược hướng thì bù nhau", "**Tổng ba góc liên tiếp trên một đường thẳng:** các tia nằm giữa chia góc bẹt thành các góc có tổng $180^\\circ$", "**Đếm:** $n$ đường thẳng đồng quy tạo $2n(n-1)$ góc (không kể góc bẹt) và $n(n-1)$ cặp góc đối đỉnh; $k$ đường thẳng song song cùng bị một cát tuyến cắt có $2\\cdot\\dfrac{k(k-1)}{2}$ cặp góc so le trong"]}]}, "8|2": {"ten": "Chương III. Tứ giác", "sgk": "Toán 8 – Kết nối tri thức với cuộc sống, tập một", "bai": [{"t": "Bài 10. Tứ giác", "l": ["**Tứ giác $ABCD$:** hình gồm bốn đoạn thẳng $AB$, $BC$, $CD$, $DA$, trong đó không có hai đoạn thẳng nào cùng nằm trên một đường thẳng", "**Các yếu tố:** đỉnh $A, B, C, D$; cạnh $AB, BC, CD, DA$; hai cạnh **kề** có chung một đỉnh, hai cạnh **đối** không có đỉnh chung; hai **đường chéo** $AC$, $BD$ (nối hai đỉnh đối); hai **góc đối** là góc ở hai đỉnh đối", "**Tứ giác lồi:** tứ giác luôn nằm trong một nửa mặt phẳng có bờ là đường thẳng chứa bất kì cạnh nào của nó (chương này chỉ xét tứ giác lồi)", "**Định lí tổng các góc:** $\\widehat{A} + \\widehat{B} + \\widehat{C} + \\widehat{D} = 360^\\circ$", "**Góc ngoài:** góc kề bù với một góc của tứ giác; tổng bốn góc ngoài (mỗi đỉnh một góc) bằng $4 \\cdot 180^\\circ - 360^\\circ = 360^\\circ$", "**Lưu ý:** tổng các góc của tam giác là $180^\\circ$, của tứ giác là $360^\\circ$ – không nhầm lẫn"]}, {"t": "Bài 11. Hình thang cân", "l": ["**Hình thang:** tứ giác có hai cạnh đối song song; hai cạnh song song là hai **đáy**, hai cạnh kia là hai **cạnh bên**; đường vuông góc giữa hai đáy là **đường cao**", "**Góc của hình thang** $ABCD$ $(AB \\parallel CD)$: $\\widehat{A} + \\widehat{D} = 180^\\circ$, $\\ \\widehat{B} + \\widehat{C} = 180^\\circ$ (hai góc trong cùng phía)", "**Hình thang vuông:** hình thang có một góc vuông", "**Hình thang cân:** hình thang có hai góc kề một đáy bằng nhau: $\\widehat{C} = \\widehat{D}$ (và khi đó $\\widehat{A} = \\widehat{B}$)", "**Tính chất:** trong hình thang cân, hai cạnh bên bằng nhau ($AD = BC$) và hai đường chéo bằng nhau ($AC = BD$)", "**Dấu hiệu nhận biết:** hình thang có hai đường chéo bằng nhau là hình thang cân", "**Lưu ý:** hình thang có hai cạnh bên bằng nhau **chưa chắc** là hình thang cân (có thể là hình bình hành)", "**Đường cao hình thang cân:** kẻ $AH \\perp CD$, $BK \\perp CD$ thì $HK = AB$ và $DH = KC = \\dfrac{CD - AB}{2}$"]}, {"t": "Bài 12. Hình bình hành", "l": ["**Định nghĩa:** hình bình hành là tứ giác có các cạnh đối song song: $AB \\parallel CD$, $AD \\parallel BC$", "**Tính chất:** các cạnh đối bằng nhau ($AB = CD$, $AD = BC$); các góc đối bằng nhau ($\\widehat{A} = \\widehat{C}$, $\\widehat{B} = \\widehat{D}$); hai đường chéo cắt nhau tại trung điểm của mỗi đường ($OA = OC$, $OB = OD$)", "**Hai góc kề một cạnh bù nhau:** $\\widehat{A} + \\widehat{B} = 180^\\circ$", "**Dấu hiệu 1:** tứ giác có các cạnh đối bằng nhau là hình bình hành", "**Dấu hiệu 2:** tứ giác có hai cạnh đối song song và bằng nhau là hình bình hành", "**Dấu hiệu 3:** tứ giác có các góc đối bằng nhau là hình bình hành", "**Dấu hiệu 4:** tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường là hình bình hành", "**Lưu ý:** hai đường chéo của hình bình hành nói chung **không** bằng nhau và **không** vuông góc"]}, {"t": "Bài 13. Hình chữ nhật", "l": ["**Định nghĩa:** hình chữ nhật là tứ giác có bốn góc vuông", "**Tính chất:** hình chữ nhật là hình bình hành và là hình thang cân; hai đường chéo **bằng nhau** và cắt nhau tại trung điểm của mỗi đường ($OA = OB = OC = OD$)", "**Dấu hiệu:** tứ giác có ba góc vuông; hình thang cân có một góc vuông; hình bình hành có một góc vuông; hình bình hành có hai đường chéo bằng nhau – đều là hình chữ nhật", "**Áp dụng vào tam giác vuông:** trong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền: $\\triangle ABC$ vuông tại $A$, $M$ là trung điểm $BC$ thì $AM = MB = MC = \\dfrac{BC}{2}$", "**Đảo lại:** tam giác có đường trung tuyến ứng với một cạnh bằng nửa cạnh ấy thì là tam giác vuông", "**Diện tích, chu vi (lớp 6):** $S = a \\cdot b$, $\\ C = 2(a + b)$"]}, {"t": "Bài 14. Hình thoi và hình vuông", "l": ["**Hình thoi:** tứ giác có bốn cạnh bằng nhau", "**Tính chất hình thoi:** hình thoi là hình bình hành; hai đường chéo **vuông góc** với nhau và là các đường **phân giác** của các góc của hình thoi", "**Dấu hiệu hình thoi:** tứ giác có bốn cạnh bằng nhau; hình bình hành có hai cạnh kề bằng nhau; hình bình hành có hai đường chéo vuông góc; hình bình hành có một đường chéo là đường phân giác của một góc", "**Hình vuông:** tứ giác có bốn góc vuông và bốn cạnh bằng nhau; hình vuông vừa là hình chữ nhật vừa là hình thoi", "**Tính chất hình vuông:** hai đường chéo bằng nhau, vuông góc, cắt nhau tại trung điểm mỗi đường; mỗi đường chéo tạo với cạnh góc $45^\\circ$", "**Dấu hiệu hình vuông:** hình chữ nhật có hai cạnh kề bằng nhau, hoặc hai đường chéo vuông góc, hoặc một đường chéo là phân giác một góc; hình thoi có một góc vuông, hoặc hai đường chéo bằng nhau", "**Diện tích (lớp 6):** hình thoi $S = \\dfrac{d_1 \\cdot d_2}{2}$; hình vuông cạnh $a$: $S = a^2$, $C = 4a$"]}, {"t": "⭐ Hay dùng khi làm bài", "l": ["**Tính góc tứ giác:** $360^\\circ$ trừ tổng các góc đã biết; góc tỉ lệ $p : q : r : s$ thì mỗi phần $k = \\dfrac{360^\\circ}{p + q + r + s}$", "**Hai tia phân giác của $\\widehat{A}$, $\\widehat{B}$** trong tứ giác $ABCD$ cắt nhau tại $I$: $\\widehat{AIB} = \\dfrac{\\widehat{C} + \\widehat{D}}{2}$", "**Phân giác + song song:** tia phân giác của một góc hình bình hành (hình chữ nhật) cắt cạnh đối tạo ra **tam giác cân** (góc so le trong)", "**Trung tuyến cạnh huyền:** $MA = MB = MC$ tạo hai tam giác cân $MAB$, $MAC$; $\\widehat{AMC} = 2\\widehat{B}$", "**Tam giác cân có một góc $60^\\circ$ là tam giác đều;** hình thoi có góc $60^\\circ$ thì đường chéo ngắn bằng cạnh", "**Diện tích:** hình bình hành $S = a \\cdot h$; tứ giác có hai đường chéo vuông góc $S = \\dfrac{d_1 \\cdot d_2}{2}$; tam giác $S = \\dfrac{1}{2} a \\cdot h$", "**Bất đẳng thức tam giác:** $|b - c| < a < b + c$ (dùng để giới hạn độ dài đường chéo)", "**Trọng tâm:** $AG = \\dfrac{2}{3} AM$ ($AM$ là trung tuyến)", "**Đếm:** chọn 2 trong $k$ đối tượng có $\\dfrac{k(k - 1)}{2}$ cách; chọn 4 trong $n$ điểm có $\\dfrac{n(n - 1)(n - 2)(n - 3)}{24}$ cách", "**Chứng minh thẳng hàng, trung điểm:** dựng hình bình hành nhận hai đoạn cần xét làm hai đường chéo"]}]}, "9|3": {"ten": "Chương IV. Hệ thức lượng trong tam giác vuông", "sgk": "Toán 9 – Kết nối tri thức với cuộc sống, tập một", "bai": [{"t": "Bài 11. Tỉ số lượng giác của góc nhọn", "l": ["**Cạnh đối, cạnh kề:** trong tam giác vuông, với góc nhọn $\\alpha$: cạnh góc vuông đi qua đỉnh của $\\alpha$ là **cạnh kề**, cạnh góc vuông còn lại là **cạnh đối**; cạnh đối diện góc vuông là **cạnh huyền**", "**Định nghĩa:** $\\sin\\alpha = \\dfrac{\\text{cạnh đối}}{\\text{cạnh huyền}}$, $\\ \\cos\\alpha = \\dfrac{\\text{cạnh kề}}{\\text{cạnh huyền}}$, $\\ \\tan\\alpha = \\dfrac{\\text{cạnh đối}}{\\text{cạnh kề}}$, $\\ \\cot\\alpha = \\dfrac{\\text{cạnh kề}}{\\text{cạnh đối}}$", "**Ví dụ:** tam giác $ABC$ vuông tại $A$: $\\sin B = \\dfrac{AC}{BC}$, $\\cos B = \\dfrac{AB}{BC}$, $\\tan B = \\dfrac{AC}{AB}$, $\\cot B = \\dfrac{AB}{AC}$", "**Nhận xét:** với góc nhọn $\\alpha$: $0 < \\sin\\alpha < 1$, $\\ 0 < \\cos\\alpha < 1$, $\\ \\tan\\alpha > 0$, $\\ \\cot\\alpha > 0$; tỉ số lượng giác chỉ phụ thuộc độ lớn của góc, không phụ thuộc tam giác vuông được chọn", "**Góc $30^\\circ$:** $\\sin 30^\\circ = \\tfrac12$, $\\cos 30^\\circ = \\tfrac{\\sqrt3}{2}$, $\\tan 30^\\circ = \\tfrac{\\sqrt3}{3}$, $\\cot 30^\\circ = \\sqrt3$", "**Góc $45^\\circ$:** $\\sin 45^\\circ = \\cos 45^\\circ = \\tfrac{\\sqrt2}{2}$, $\\ \\tan 45^\\circ = \\cot 45^\\circ = 1$", "**Góc $60^\\circ$:** $\\sin 60^\\circ = \\tfrac{\\sqrt3}{2}$, $\\cos 60^\\circ = \\tfrac12$, $\\tan 60^\\circ = \\sqrt3$, $\\cot 60^\\circ = \\tfrac{\\sqrt3}{3}$", "**Hai góc phụ nhau** ($\\alpha + \\beta = 90^\\circ$): $\\sin\\alpha = \\cos\\beta$, $\\ \\cos\\alpha = \\sin\\beta$, $\\ \\tan\\alpha = \\cot\\beta$, $\\ \\cot\\alpha = \\tan\\beta$", "**Máy tính cầm tay:** để chế độ **độ (D)**; bấm sin, cos, tan để tính tỉ số; bấm SHIFT sin (cos, tan) để tìm góc; $\\cot\\alpha = 1 : \\tan\\alpha$", "**Lưu ý:** với góc nhọn, góc càng lớn thì $\\sin$, $\\tan$ càng lớn còn $\\cos$, $\\cot$ càng nhỏ"]}, {"t": "Bài 12. Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng", "l": ["**Định lí:** trong tam giác vuông, mỗi cạnh góc vuông bằng **cạnh huyền nhân sin góc đối** hoặc **nhân côsin góc kề**; bằng **cạnh góc vuông kia nhân tang góc đối** hoặc **nhân côtang góc kề**", "**Tam giác $ABC$ vuông tại $A$** ($BC = a$, $CA = b$, $AB = c$): $b = a\\sin B = a\\cos C$, $\\ c = a\\sin C = a\\cos B$", "**Tiếp theo:** $b = c\\tan B = c\\cot C$, $\\ c = b\\tan C = b\\cot B$", "**Suy ra:** cạnh huyền $a = \\dfrac{b}{\\sin B} = \\dfrac{b}{\\cos C}$; cạnh góc vuông $c = \\dfrac{b}{\\tan B}$", "**Giải tam giác vuông:** tìm các cạnh, góc còn lại khi biết hai cạnh, hoặc một cạnh và một góc nhọn; hai góc nhọn luôn có $\\widehat B + \\widehat C = 90^\\circ$", "**Góc nâng, góc hạ:** góc nâng (nhìn lên) và góc hạ (nhìn xuống) là góc giữa tia nhìn và phương nằm ngang; góc hạ bằng góc tạo bởi tia nhìn và mặt đất (so le trong)", "**Ứng dụng:** đo chiều cao (cột, tháp, cây), khoảng cách không đến được (qua sông), độ dốc, độ cao máy bay, độ sâu tàu ngầm…; nhớ **cộng chiều cao tầm mắt** khi đề cho", "**Làm tròn:** tính với giá trị chính xác (hoặc nhiều chữ số), chỉ làm tròn **kết quả cuối cùng** theo yêu cầu của đề"]}, {"t": "⭐ Hay dùng khi làm bài", "l": ["**Hệ thức cơ bản:** $\\sin^2\\alpha + \\cos^2\\alpha = 1$; $\\ \\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}$; $\\ \\cot\\alpha = \\dfrac{\\cos\\alpha}{\\sin\\alpha}$; $\\ \\tan\\alpha\\cdot\\cot\\alpha = 1$", "**Đường cao $AH$ của tam giác $ABC$ vuông tại $A$:** $\\widehat{HAC} = \\widehat B$, $\\widehat{BAH} = \\widehat C$; $AH = AB\\sin B = AC\\sin C$; $BH = AB\\cos B$", "**Hệ quả:** $AB^2 = BH\\cdot BC$, $\\ AC^2 = CH\\cdot BC$, $\\ AH^2 = BH\\cdot CH$, $\\ AH\\cdot BC = AB\\cdot AC$", "**Trung tuyến ứng với cạnh huyền** bằng nửa cạnh huyền: $AM = \\dfrac{BC}{2}$", "**Diện tích:** tam giác $S = \\dfrac12 ab\\sin C$ ($C$ nhọn); hình bình hành $S = ab\\sin\\alpha$; tứ giác có hai đường chéo $d_1, d_2$ hợp góc $\\varphi$: $S = \\dfrac12 d_1 d_2\\sin\\varphi$", "**Hai góc nâng** $\\alpha < \\beta$ đo tại hai điểm cách nhau $d$ (thẳng hàng với chân tháp): $h = \\dfrac{d}{\\cot\\alpha - \\cot\\beta}$", "**Chia cho $\\cos\\alpha$:** biểu thức $\\dfrac{m\\sin\\alpha + n\\cos\\alpha}{p\\sin\\alpha + q\\cos\\alpha} = \\dfrac{m\\tan\\alpha + n}{p\\tan\\alpha + q}$", "**Đánh giá:** $1 < \\sin\\alpha + \\cos\\alpha \\le \\sqrt2$; $\\ \\sin\\alpha\\cos\\alpha \\le \\tfrac12$; $\\ \\tan\\alpha + \\cot\\alpha \\ge 2$ (dấu bằng khi $\\alpha = 45^\\circ$)", "**Góc đặc biệt dựng hình:** $\\tan 15^\\circ = 2 - \\sqrt3$, $\\ \\tan 22{,}5^\\circ = \\sqrt2 - 1$; tam giác vuông có góc $15^\\circ$: đường cao bằng $\\tfrac14$ cạnh huyền", "**Không có tam giác vuông?** Kẻ thêm đường cao để tạo tam giác vuông (tam giác thường, hình thang, hình bình hành, bài toán thực tế)"]}]}, "10|4": {"ten": "Chương V. Các số đặc trưng của mẫu số liệu không ghép nhóm", "sgk": "Toán 10 – Kết nối tri thức với cuộc sống, tập một", "bai": [{"t": "Bài 12. Số gần đúng và sai số", "l": ["**Số gần đúng:** trong đo đạc, tính toán ta thường chỉ có giá trị xấp xỉ $\\overline{a}$ của số đúng $a$; $\\overline{a}$ gọi là số gần đúng của $a$", "**Sai số tuyệt đối:** $\\Delta_a = |\\overline{a} - a|$ (luôn $\\ge 0$)", "**Độ chính xác:** nếu $\\Delta_a \\le d$ thì $d$ là độ chính xác của $\\overline{a}$, viết $a = \\overline{a} \\pm d$; khi đó $\\overline{a} - d \\le a \\le \\overline{a} + d$", "**Sai số tương đối:** $\\delta_a = \\dfrac{\\Delta_a}{|\\overline{a}|}$; vì $\\Delta_a \\le d$ nên $\\delta_a \\le \\dfrac{d}{|\\overline{a}|}$ (thường viết dưới dạng phần trăm). $\\delta_a$ càng nhỏ thì phép đo càng chính xác", "**Quy tròn đến một hàng:** chữ số ngay sau hàng quy tròn nhỏ hơn 5 thì giữ nguyên, lớn hơn hoặc bằng 5 thì cộng thêm 1 vào chữ số hàng quy tròn; bỏ các chữ số sau (phần thập phân) hoặc thay bằng chữ số 0 (phần nguyên)", "**Sai số của số quy tròn:** quy tròn đến một hàng thì sai số tuyệt đối không vượt quá nửa đơn vị của hàng đó (ví dụ quy tròn đến hàng phần trăm thì $\\Delta \\le 0{,}005$)", "**Quy tròn theo độ chính xác $d$:** khi không nói rõ hàng, quy tròn $\\overline{a}$ đến **hàng thấp nhất mà $d$ nhỏ hơn 1 đơn vị của hàng đó**. Ví dụ $2\\,841\\,675 \\pm 300$: $300 < 1\\,000$ nên quy tròn đến hàng nghìn được $2\\,842\\,000$", "**Lưu ý:** số quy tròn đến hàng phần mười bằng $r$ khi số đúng thuộc $[r - 0{,}05;\\ r + 0{,}05)$; quy tròn nhiều lần liên tiếp có thể khác quy tròn một lần"]}, {"t": "Bài 13. Các số đặc trưng đo xu thế trung tâm", "l": ["**Số trung bình:** $\\overline{x} = \\dfrac{x_1 + x_2 + \\dots + x_n}{n}$; với bảng tần số $\\overline{x} = \\dfrac{m_1x_1 + m_2x_2 + \\dots + m_kx_k}{n}$, trong đó $n = m_1 + m_2 + \\dots + m_k$ là cỡ mẫu", "**Ý nghĩa:** số trung bình là giá trị trung bình cộng, dùng làm đại diện khi số liệu không có giá trị quá lớn hoặc quá nhỏ", "**Trung vị $M_e$:** sắp xếp mẫu theo thứ tự không giảm $x_1 \\le x_2 \\le \\dots \\le x_n$. Nếu $n$ lẻ thì $M_e = x_{\\frac{n+1}{2}}$; nếu $n$ chẵn thì $M_e = \\dfrac{1}{2}\\left(x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}\\right)$", "**Ý nghĩa của trung vị:** ít bị ảnh hưởng bởi giá trị bất thường, nên dùng khi mẫu có giá trị quá lớn hoặc quá nhỏ", "**Tứ phân vị:** sắp xếp mẫu không giảm; $Q_2 = M_e$; $Q_1$ là trung vị của nửa số liệu bên trái $Q_2$; $Q_3$ là trung vị của nửa số liệu bên phải $Q_2$", "**Quy ước khi tính $Q_1, Q_3$:** nếu $n$ lẻ thì **không** tính $Q_2$ vào hai nửa; nếu $n$ chẵn thì hai nửa là $\\dfrac{n}{2}$ số đầu và $\\dfrac{n}{2}$ số cuối. Ba giá trị $Q_1, Q_2, Q_3$ chia mẫu thành bốn phần, mỗi phần chứa khoảng 25% số liệu", "**Mốt $M_o$:** giá trị có tần số lớn nhất. Một mẫu có thể có một hoặc nhiều mốt", "**Đọc bảng tần số:** khi các giá trị được xếp tăng dần, giá trị $x_i$ chiếm $m_i$ vị trí liên tiếp; dùng tần số cộng dồn để tìm số ở vị trí cần thiết"]}, {"t": "Bài 14. Các số đặc trưng đo độ phân tán", "l": ["**Khoảng biến thiên:** $R = x_{\\max} - x_{\\min}$ (giá trị lớn nhất trừ giá trị nhỏ nhất); dễ tính nhưng rất nhạy với giá trị bất thường", "**Khoảng tứ phân vị:** $\\Delta_Q = Q_3 - Q_1$ – độ dài khoảng chứa khoảng 50% số liệu ở giữa, ít bị ảnh hưởng bởi giá trị bất thường", "**Giá trị bất thường:** $x$ là giá trị bất thường nếu $x > Q_3 + 1{,}5\\Delta_Q$ hoặc $x < Q_1 - 1{,}5\\Delta_Q$", "**Phương sai:** $s^2 = \\dfrac{1}{n}\\left[(x_1 - \\overline{x})^2 + (x_2 - \\overline{x})^2 + \\dots + (x_n - \\overline{x})^2\\right]$; với bảng tần số $s^2 = \\dfrac{1}{n}\\left[m_1(x_1 - \\overline{x})^2 + \\dots + m_k(x_k - \\overline{x})^2\\right]$", "**Công thức tính nhanh:** $s^2 = \\dfrac{1}{n}\\left(m_1x_1^2 + m_2x_2^2 + \\dots + m_kx_k^2\\right) - \\overline{x}^2$", "**Độ lệch chuẩn:** $s = \\sqrt{s^2}$, có cùng đơn vị với số liệu", "**Ý nghĩa:** $R, \\Delta_Q, s^2, s$ càng lớn thì số liệu càng phân tán (kém đồng đều, kém ổn định); so sánh độ ổn định của hai mẫu bằng độ lệch chuẩn", "**Lưu ý:** SGK Toán 10 dùng phương sai chia cho $n$ (không chia cho $n - 1$)"]}, {"t": "Bài tập cuối chương V", "l": ["**Bảng tần số, biểu đồ cột:** hàng (trục) giá trị cho $x_i$, hàng tần số (chiều cao cột) cho $m_i$; cỡ mẫu là tổng các tần số", "**Chọn số đặc trưng đại diện:** mẫu có giá trị bất thường thì dùng trung vị, khoảng tứ phân vị; mẫu đều đặn thì dùng số trung bình, độ lệch chuẩn", "**So sánh hai mẫu:** so sánh xu thế trung tâm bằng $\\overline{x}$ hoặc $M_e$; so sánh mức độ đồng đều bằng $s$ hoặc $\\Delta_Q$"]}, {"t": "⭐ Hay dùng khi làm bài", "l": ["**Tổng các giá trị:** $\\sum x_i = n\\overline{x}$; thêm giá trị $t$ thì $\\overline{x}' = \\dfrac{n\\overline{x} + t}{n + 1}$; sửa $q$ thành $p$ thì $\\overline{x}' = \\overline{x} + \\dfrac{p - q}{n}$", "**Tổng bình phương:** $\\sum x_i^2 = n\\left(s^2 + \\overline{x}^2\\right)$; $\\sum (x_i - \\overline{x})^2 = ns^2$; $\\sum (x_i - \\overline{x}) = 0$", "**Gộp hai nhóm:** $\\overline{x} = \\dfrac{n_1\\overline{x}_1 + n_2\\overline{x}_2}{n_1 + n_2}$; $s^2 = \\dfrac{n_1(s_1^2 + \\overline{x}_1^2) + n_2(s_2^2 + \\overline{x}_2^2)}{n_1 + n_2} - \\overline{x}^2$", "**Biến đổi tuyến tính** $y_i = ax_i + b$: $\\overline{y} = a\\overline{x} + b$; $M_e(y) = aM_e(x) + b$ (với $a > 0$); $R_y = |a|R_x$, $\\Delta_{Q}(y) = |a|\\Delta_Q(x)$, $s_y = |a|s_x$, $s_y^2 = a^2s_x^2$", "**Thêm hoặc bớt đúng số trung bình:** $\\overline{x}$ không đổi; thêm thì $s'^2 = \\dfrac{ns^2}{n + 1}$, bớt thì $s'^2 = \\dfrac{ns^2}{n - 1}$", "**Tổng bình phương độ lệch so với số $a$:** $\\sum (x_i - a)^2 = n\\left[s^2 + (\\overline{x} - a)^2\\right]$, nhỏ nhất khi $a = \\overline{x}$", "**Mẫu các số nguyên liên tiếp** $1;\\ 2;\\ \\dots;\\ n$: $\\overline{x} = \\dfrac{n + 1}{2}$, $s^2 = \\dfrac{n^2 - 1}{12}$ (tịnh tiến không đổi phương sai)", "**Sai số của tổng, hiệu:** độ chính xác bằng tổng các độ chính xác ($d_1 + d_2$); chu vi hình chữ nhật $P = 2(a + b)$ có độ chính xác $2(d_1 + d_2)$", "**Diện tích từ cạnh gần đúng:** $(\\overline{a} - d_1)(\\overline{b} - d_2) \\le S \\le (\\overline{a} + d_1)(\\overline{b} + d_2)$; hình vuông: $|S - \\overline{a}^2| \\le 2\\overline{a}d + d^2$", "**Giá trị bất thường:** ngoài đoạn $[Q_1 - 1{,}5\\Delta_Q;\\ Q_3 + 1{,}5\\Delta_Q]$; chỉ cần kiểm tra $x_{\\min}$ và $x_{\\max}$"]}]}, "11|2": {"ten": "Chương III. Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm", "sgk": "Toán 11 – Kết nối tri thức với cuộc sống, tập một", "bai": [{"t": "Bài 9. Mẫu số liệu ghép nhóm", "l": ["**Mẫu số liệu ghép nhóm:** mẫu số liệu cho dưới dạng bảng tần số của các nhóm số liệu, mỗi nhóm là nửa khoảng $[a_i; a_{i+1})$, $i = 1, 2, \\dots, k$, với $a_1 < a_2 < \\dots < a_{k+1}$", "**Đầu mút – độ dài:** $a_i$ là đầu mút trái, $a_{i+1}$ là đầu mút phải; **độ dài nhóm** là $a_{i+1} - a_i$ (thường các nhóm có cùng độ dài $h$)", "**Tần số** $m_i$ của nhóm $[a_i; a_{i+1})$: số giá trị $x$ của mẫu thoả mãn $a_i \\le x < a_{i+1}$; **cỡ mẫu** $n = m_1 + m_2 + \\dots + m_k$", "**Giá trị đại diện** của nhóm $[a_i; a_{i+1})$: $x_i = \\dfrac{a_i + a_{i+1}}{2}$ (trung điểm của nhóm)", "**Tần số tương đối** của nhóm thứ $i$: $f_i = \\dfrac{m_i}{n} \\cdot 100\\%$; tổng các tần số tương đối bằng $100\\%$", "**Ghép nhóm mẫu số liệu:** chia miền giá trị thành các nhóm liền nhau (nhóm đầu chứa giá trị nhỏ nhất, nhóm cuối chứa giá trị lớn nhất), rồi đếm số giá trị thuộc mỗi nhóm", "**Số liệu rời rạc:** nhóm $[a; b]$ (số nguyên) được hiệu chỉnh thành $[a - 0{,}5; b + 0{,}5)$ để các nhóm liền nhau trước khi tính các số đặc trưng", "**Lưu ý:** mẫu ghép nhóm mất thông tin về từng giá trị, nên các số đặc trưng tính từ mẫu ghép nhóm chỉ là **giá trị xấp xỉ** của các số đặc trưng của mẫu số liệu gốc"]}, {"t": "Bài 10. Các số đặc trưng đo xu thế trung tâm", "l": ["**Số trung bình:** $\\bar x = \\dfrac{m_1x_1 + m_2x_2 + \\dots + m_kx_k}{n}$, với $x_i$ là giá trị đại diện, $m_i$ là tần số của nhóm thứ $i$", "**Tần số tích luỹ** của nhóm thứ $i$: $m_1 + m_2 + \\dots + m_i$", "**Mốt:** nhóm chứa mốt $[a_j; a_{j+1})$ là nhóm có tần số lớn nhất; $M_0 = a_j + \\dfrac{m_j - m_{j-1}}{(m_j - m_{j-1}) + (m_j - m_{j+1})} \\cdot h$", "**Quy ước trong công thức mốt:** nếu nhóm chứa mốt là nhóm đầu thì $m_{j-1} = 0$; là nhóm cuối thì $m_{j+1} = 0$ ($m_0 = m_{k+1} = 0$)", "**Trung vị:** nhóm chứa trung vị $[a_p; a_{p+1})$ là nhóm đầu tiên có tần số tích luỹ $\\ge \\dfrac n2$; $M_e = a_p + \\dfrac{\\frac n2 - (m_1 + \\dots + m_{p-1})}{m_p} \\cdot (a_{p+1} - a_p)$", "**Tứ phân vị thứ nhất:** nhóm chứa $Q_1$ là nhóm đầu tiên có tần số tích luỹ $\\ge \\dfrac n4$; $Q_1 = a_p + \\dfrac{\\frac n4 - (m_1 + \\dots + m_{p-1})}{m_p} \\cdot (a_{p+1} - a_p)$", "**Tứ phân vị thứ ba:** nhóm chứa $Q_3$ là nhóm đầu tiên có tần số tích luỹ $\\ge \\dfrac{3n}{4}$; $Q_3 = a_p + \\dfrac{\\frac{3n}{4} - (m_1 + \\dots + m_{p-1})}{m_p} \\cdot (a_{p+1} - a_p)$", "**Tứ phân vị thứ hai:** $Q_2 = M_e$; các tứ phân vị chia mẫu thành 4 phần, mỗi phần chứa khoảng $25\\%$ số liệu", "**Ý nghĩa:** $\\bar x$ là giá trị trung bình; $M_e$ chia đôi mẫu (khoảng $50\\%$ số liệu nhỏ hơn $M_e$); $M_0$ đại diện cho giá trị có khả năng xuất hiện nhiều nhất", "**Lưu ý:** nếu $m_1 + \\dots + m_p = \\dfrac n2$ thì $M_e = a_{p+1}$ (đầu mút phải của nhóm chứa trung vị)"]}, {"t": "⭐ Hay dùng khi làm bài", "l": ["**Làm tròn:** tính chính xác (phân số), chỉ làm tròn kết quả cuối cùng", "**Bảng tần số tương đối:** $\\bar x = \\dfrac{f_1x_1 + \\dots + f_kx_k}{100}$; trong công thức $M_e$, $M_0$ có thể thay $m_i$ bằng $f_i$ và $n$ bằng $100$", "**Bảng tần số tích luỹ:** $m_i$ = (tích luỹ nhóm $i$) − (tích luỹ nhóm $i - 1$); $n$ = tích luỹ của nhóm cuối", "**Gộp hai mẫu cùng các nhóm:** tần số gộp = tổng tần số; $\\bar x_{\\text{chung}} = \\dfrac{n_A\\bar x_A + n_B\\bar x_B}{n_A + n_B}$", "**Biến đổi tuyến tính:** nếu mọi giá trị $y = ax + b$ ($a > 0$) thì $\\bar y = a\\bar x + b$, $M_e(y) = aM_e(x) + b$", "**Bài toán ngược:** ẩn tần số $x$ nằm trong cả $n$ và tần số tích luỹ; giá trị của $M_e$ (hay $Q_1, Q_3, M_0$) cho biết nhóm chứa nó", "**Nhóm $p$ chứa trung vị** khi $m_1 + \\dots + m_{p-1} < \\dfrac n2 \\le m_1 + \\dots + m_p$", "**Phân bố đều trong nhóm:** số đối tượng trong $[c; d) \\subset [a_i; a_{i+1})$ xấp xỉ $m_i \\cdot \\dfrac{d - c}{a_{i+1} - a_i}$"]}]}, "12|2": {"ten": "Chương III. Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm", "sgk": "Toán 12 – Kết nối tri thức với cuộc sống, tập một", "bai": [{"t": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị", "l": ["**Mẫu số liệu ghép nhóm:** các nhóm $[a_1; a_2), [a_2; a_3), \\dots, [a_k; a_{k+1})$ với tần số $m_1, m_2, \\dots, m_k$; cỡ mẫu $n = m_1 + m_2 + \\dots + m_k$", "**Khoảng biến thiên:** $R = a_{k+1} - a_1$ (đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu)", "**Ý nghĩa của $R$:** dùng đo độ phân tán của mẫu số liệu; $R$ càng lớn thì mẫu càng phân tán. $R$ của mẫu ghép nhóm là giá trị xấp xỉ khoảng biến thiên của mẫu gốc và rất nhạy với giá trị bất thường", "**Tần số tích luỹ:** $cf_i = m_1 + m_2 + \\dots + m_i$; tần số $m_i = cf_i - cf_{i-1}$", "**Nhóm chứa $Q_1$ (tương ứng $Q_2$, $Q_3$):** nhóm đầu tiên $[a_p; a_{p+1})$ có tần số tích luỹ lớn hơn hoặc bằng $\\frac n4$ (tương ứng $\\frac n2$, $\\frac{3n}{4}$)", "**Tứ phân vị thứ nhất:** $Q_1 = a_p + \\dfrac{\\frac{n}{4} - (m_1 + \\dots + m_{p-1})}{m_p}(a_{p+1} - a_p)$", "**Tứ phân vị thứ ba:** $Q_3 = a_q + \\dfrac{\\frac{3n}{4} - (m_1 + \\dots + m_{q-1})}{m_q}(a_{q+1} - a_q)$, với $[a_q; a_{q+1})$ là nhóm chứa $Q_3$", "**Tứ phân vị thứ hai** $Q_2$ chính là trung vị: $Q_2 = a_r + \\dfrac{\\frac{n}{2} - (m_1 + \\dots + m_{r-1})}{m_r}(a_{r+1} - a_r)$; luôn có $Q_1 \\le Q_2 \\le Q_3$", "**Khoảng tứ phân vị:** $\\Delta_Q = Q_3 - Q_1$; là giá trị xấp xỉ khoảng tứ phân vị của mẫu gốc", "**Ý nghĩa của $\\Delta_Q$:** đo độ phân tán của khoảng 50% số liệu nằm ở giữa mẫu; ít bị ảnh hưởng bởi giá trị bất thường hơn $R$; luôn có $\\Delta_Q \\le R$", "**Giá trị bất thường:** giá trị $x$ với $x > Q_3 + 1{,}5\\Delta_Q$ hoặc $x < Q_1 - 1{,}5\\Delta_Q$ (khoảng tứ phân vị giúp nhận ra giá trị bất thường)", "**Lưu ý:** trong công thức $Q$, độ dài $a_{p+1} - a_p$ là độ dài của CHÍNH nhóm chứa $Q$ (các nhóm có thể dài khác nhau); $C$ là tổng tần số các nhóm đứng TRƯỚC nhóm đó"]}, {"t": "Bài 10. Phương sai và độ lệch chuẩn", "l": ["**Giá trị đại diện:** $x_i = \\dfrac{a_i + a_{i+1}}{2}$ (trung điểm của nhóm thứ $i$)", "**Số trung bình:** $\\bar x = \\dfrac{m_1x_1 + m_2x_2 + \\dots + m_kx_k}{n}$", "**Phương sai:** $s^2 = \\dfrac{m_1(x_1 - \\bar x)^2 + m_2(x_2 - \\bar x)^2 + \\dots + m_k(x_k - \\bar x)^2}{n}$", "**Công thức rút gọn:** $s^2 = \\dfrac{m_1x_1^2 + m_2x_2^2 + \\dots + m_kx_k^2}{n} - \\bar x^2$", "**Độ lệch chuẩn:** $s = \\sqrt{s^2}$; $s$ có cùng đơn vị với số liệu, $s^2$ có đơn vị là bình phương đơn vị của số liệu", "**Ý nghĩa:** phương sai, độ lệch chuẩn càng lớn thì số liệu càng phân tán quanh số trung bình; dùng để so sánh độ đồng đều, độ ổn định, mức độ rủi ro (đầu tư: độ lệch chuẩn của lợi nhuận càng lớn thì rủi ro càng cao)", "**Lưu ý:** phương sai, độ lệch chuẩn của mẫu ghép nhóm là giá trị xấp xỉ của mẫu gốc; chia cho $n$ (không phải $n - 1$); luôn có $s^2 \\ge 0$", "**Tần số tương đối:** nếu bảng cho tỉ lệ $p_i\\%$ thì $\\bar x = \\dfrac{\\sum p_ix_i}{100}$, $s^2 = \\dfrac{\\sum p_ix_i^2}{100} - \\bar x^2$"]}, {"t": "⭐ Hay dùng khi làm bài", "l": ["**Biến đổi $y = ax + b$:** $\\bar y = a\\bar x + b$; $s_y^2 = a^2s_x^2$; $s_y = |a|\\,s_x$; $R_y = |a|\\,R_x$; $\\Delta_{Q,y} = |a|\\,\\Delta_{Q,x}$; nếu $a < 0$ thì $Q_1' = aQ_3 + b$, $Q_3' = aQ_1 + b$", "**Cộng cùng một số** vào mọi giá trị: $R$, $\\Delta_Q$, $s^2$, $s$ không đổi; **nhân mọi tần số với $k$:** $Q_1$, $Q_3$, $\\bar x$, $s^2$ không đổi", "**Hai tổng then chốt:** $\\sum m_ix_i = n\\bar x$; $\\ \\sum m_ix_i^2 = n(s^2 + \\bar x^2)$ – dùng khi gộp mẫu, thêm, bớt hoặc sửa số liệu", "**Gộp hai mẫu** $(n_1, \\bar x_1, s_1^2)$, $(n_2, \\bar x_2, s_2^2)$: $\\bar x = \\dfrac{n_1\\bar x_1 + n_2\\bar x_2}{n_1 + n_2}$, $\\ s^2 = \\dfrac{n_1(s_1^2 + \\bar x_1^2) + n_2(s_2^2 + \\bar x_2^2)}{n_1 + n_2} - \\bar x^2$", "**Thêm $t$ số liệu bằng $\\bar x$:** $\\bar x$ không đổi, $s'^2 = \\dfrac{n s^2}{n + t}$", "**Mẫu hai nhóm** (giá trị đại diện cách nhau $h$, tần số $p$, $q$): $s^2 = \\dfrac{pq}{(p+q)^2}h^2$; **$k$ nhóm cùng tần số**, cách đều $h$: $s^2 = \\dfrac{h^2(k^2 - 1)}{12}$", "**Độ lệch so với số $t$:** $\\dfrac{1}{n}\\sum m_i(x_i - t)^2 = s^2 + (\\bar x - t)^2$, nhỏ nhất khi $t = \\bar x$", "**Bảng có ẩn:** dùng $\\sum m_i = n$, $\\sum m_ix_i = n\\bar x$, hoặc giá trị $Q$ đã biết để lập phương trình; xác định nhóm chứa $Q$ trước khi thay vào công thức"]}]}});

/* web bản 101 – hệ thống kiến thức: Lớp 12 Chương IV. Nguyên hàm và tích phân */
Object.assign(window.VG_HETHONG = window.VG_HETHONG || {}, {"12|3": {"ten": "Chương IV. Nguyên hàm và tích phân", "sgk": "Toán 12 – Kết nối tri thức với cuộc sống, tập hai", "bai": [{"t": "Bài 11. Nguyên hàm", "l": ["**Định nghĩa:** cho $f(x)$ xác định trên khoảng $K$; $F(x)$ là một nguyên hàm của $f(x)$ trên $K$ nếu $F'(x) = f(x)$ với mọi $x \\in K$", "**Họ nguyên hàm:** nếu $F$ là một nguyên hàm của $f$ thì mọi nguyên hàm có dạng $F(x) + C$ ($C$ là hằng số); kí hiệu $\\int f(x)dx = F(x) + C$", "**Hai nguyên hàm** của cùng một hàm số trên $K$ chỉ sai khác nhau một hằng số", "**Tồn tại:** mọi hàm số liên tục trên $K$ đều có nguyên hàm trên $K$", "**Tính chất 1:** $\\int kf(x)dx = k\\int f(x)dx$ với $k \\ne 0$ (chỉ đưa được HẰNG SỐ ra ngoài)", "**Tính chất 2:** $\\int [f(x) \\pm g(x)]dx = \\int f(x)dx \\pm \\int g(x)dx$", "**Lưu ý:** $\\int f'(x)dx = f(x) + C$; không có công thức cho $\\int f(x)g(x)dx$ hay $\\int \\dfrac{f(x)}{g(x)}dx$ dạng tích, thương – phải biến đổi trước (khai triển, chia, hạ bậc…)", "**Hàm luỹ thừa:** $\\int x^{\\alpha}dx = \\dfrac{x^{\\alpha + 1}}{\\alpha + 1} + C$ ($\\alpha \\ne -1$); $\\int k\\,dx = kx + C$", "**Hay gặp:** $\\int \\sqrt{x}\\,dx = \\dfrac{2}{3}x\\sqrt{x} + C$; $\\int \\dfrac{dx}{\\sqrt{x}} = 2\\sqrt{x} + C$; $\\int \\dfrac{dx}{x^{2}} = -\\dfrac{1}{x} + C$", "**Hàm $\\dfrac{1}{x}$:** $\\int \\dfrac{1}{x}dx = \\ln|x| + C$ (trên mỗi khoảng $(-\\infty; 0)$, $(0; +\\infty)$)", "**Hàm lượng giác:** $\\int \\sin x\\,dx = -\\cos x + C$; $\\int \\cos x\\,dx = \\sin x + C$", "**Lượng giác (tiếp):** $\\int \\dfrac{1}{\\cos^{2}x}dx = \\tan x + C$; $\\int \\dfrac{1}{\\sin^{2}x}dx = -\\cot x + C$", "**Hàm mũ:** $\\int e^{x}dx = e^{x} + C$; $\\int a^{x}dx = \\dfrac{a^{x}}{\\ln a} + C$ ($0 < a \\ne 1$)", "**Biến đổi hay dùng:** $\\tan^{2}x = \\dfrac{1}{\\cos^{2}x} - 1$; $\\sin^{2}\\dfrac{x}{2} = \\dfrac{1 - \\cos x}{2}$, $\\cos^{2}\\dfrac{x}{2} = \\dfrac{1 + \\cos x}{2}$; $a^{x}b^{x} = (ab)^{x}$; $e^{-x} = \\left(\\dfrac{1}{e}\\right)^{x}$", "**Nguyên hàm có điều kiện:** tìm họ $F(x) + C$, thay điều kiện $F(x_0) = y_0$ để tìm $C$", "**Kiểm tra kết quả:** lấy đạo hàm của đáp án, phải bằng đúng hàm ban đầu"]}, {"t": "Bài 12. Tích phân", "l": ["**Định nghĩa (Newton – Leibniz):** $f$ liên tục trên $[a; b]$, $F$ là một nguyên hàm của $f$: $\\int_a^b f(x)dx = F(x)\\Big|_a^b = F(b) - F(a)$", "**Ý nghĩa hình học:** $f \\ge 0$ liên tục trên $[a; b]$ thì $\\int_a^b f(x)dx$ là diện tích hình thang cong giới hạn bởi đồ thị $y = f(x)$, trục $Ox$, $x = a$, $x = b$", "**Ý nghĩa vật lí:** vật có vận tốc $v(t)$ thì độ dịch chuyển trong $[a; b]$ là $\\int_a^b v(t)dt$; quãng đường là $\\int_a^b |v(t)|dt$ (bằng nhau khi $v \\ge 0$)", "**Tốc độ thay đổi:** $\\int_a^b f'(x)dx = f(b) - f(a)$ – độ thay đổi của một đại lượng bằng tích phân tốc độ thay đổi của nó (chi phí cận biên, lưu lượng, gia tốc…)", "**Không phụ thuộc biến:** $\\int_a^b f(x)dx = \\int_a^b f(t)dt$", "**Quy ước:** $\\int_a^a f(x)dx = 0$; $\\int_b^a f(x)dx = -\\int_a^b f(x)dx$", "**Tính chất tuyến tính:** $\\int_a^b kf(x)dx = k\\int_a^b f(x)dx$; $\\int_a^b [f(x) \\pm g(x)]dx = \\int_a^b f(x)dx \\pm \\int_a^b g(x)dx$", "**Cộng đoạn:** $\\int_a^b f(x)dx = \\int_a^c f(x)dx + \\int_c^b f(x)dx$ (dùng cho hàm nhiều công thức, hàm chứa trị tuyệt đối, $\\max$, $\\min$)", "**Hàm chứa trị tuyệt đối:** tìm nghiệm của biểu thức trong dấu $|\\cdot|$, tách đoạn, bỏ dấu theo dấu của biểu thức trên từng đoạn", "**So sánh:** $f(x) \\ge 0$ trên $[a; b]$ thì $\\int_a^b f(x)dx \\ge 0$; $\\int_a^b f(x)dx = 0$ KHÔNG suy ra $f \\equiv 0$", "**Tích phân là một số:** trong đẳng thức kiểu $f(x) = g(x) + k\\int_0^1 f(t)dt$, đặt $I = \\int_0^1 f(t)dt$ (hằng số) rồi lấy tích phân hai vế", "**Giá trị trung bình:** giá trị trung bình của $f$ trên $[a; b]$ là $\\dfrac{1}{b - a}\\int_a^b f(x)dx$", "**Giá trị đặc biệt:** $\\ln 1 = 0$, $\\ln e = 1$, $e^{\\ln a} = a$; $\\sin 0 = 0$, $\\cos 0 = 1$, $\\sin\\dfrac{\\pi}{2} = 1$, $\\cos\\pi = -1$"]}, {"t": "Bài 13. Ứng dụng hình học của tích phân", "l": ["**Diện tích (một đồ thị):** hình phẳng giới hạn bởi $y = f(x)$, trục $Ox$, $x = a$, $x = b$: $S = \\int_a^b |f(x)|dx$", "**Diện tích (hai đồ thị):** hình phẳng giới hạn bởi $y = f(x)$, $y = g(x)$, $x = a$, $x = b$: $S = \\int_a^b |f(x) - g(x)|dx$", "**Cách bỏ trị tuyệt đối:** tìm nghiệm của $f(x) - g(x) = 0$ trong $[a; b]$, tách đoạn; trên mỗi đoạn lấy \"hàm trên trừ hàm dưới\"", "**Khi đề không cho $x = a$, $x = b$:** cận là hoành độ các giao điểm của hai đồ thị (hoặc của đồ thị với $Ox$)", "**Công thức nhanh:** parabol $y = ax^{2} + bx + c$ và đường thẳng cắt nhau tại $x_1 < x_2$ thì $S = \\dfrac{|a|(x_2 - x_1)^{3}}{6}$", "**Thể tích vật thể:** vật thể nằm giữa hai mặt phẳng $x = a$, $x = b$; mặt cắt vuông góc với $Ox$ tại $x$ có diện tích $S(x)$ liên tục: $V = \\int_a^b S(x)dx$", "**Diện tích mặt cắt hay gặp:** hình vuông cạnh $u$: $u^{2}$; tam giác đều cạnh $u$: $\\dfrac{\\sqrt{3}}{4}u^{2}$; nửa hình tròn đường kính $d$: $\\dfrac{\\pi d^{2}}{8}$; hình tròn bán kính $r$: $\\pi r^{2}$", "**Khối tròn xoay:** quay hình phẳng giới hạn bởi $y = f(x)$, $Ox$, $x = a$, $x = b$ quanh $Ox$: $V = \\pi\\int_a^b f^{2}(x)dx$", "**Khối \"vành khăn\":** quay hình phẳng giữa $y = f(x)$, $y = g(x)$ với $f(x) \\ge g(x) \\ge 0$ trên $[a; b]$: $V = \\pi\\int_a^b [f^{2}(x) - g^{2}(x)]dx$ (KHÔNG phải $\\pi\\int (f - g)^{2}dx$)", "**Công thức kiểm tra:** khối nón: $\\dfrac{1}{3}\\pi r^{2}h$; khối cầu: $\\dfrac{4}{3}\\pi R^{3}$; quả bầu dục (quay nửa elip bán trục $a$, $b$ quanh trục lớn): $\\dfrac{4}{3}\\pi ab^{2}$"]}, {"t": "⭐ Hay dùng khi làm bài", "l": ["**Bảng nguyên hàm:** $\\int x^{\\alpha}dx = \\dfrac{x^{\\alpha+1}}{\\alpha+1} + C$; $\\int \\dfrac{dx}{x} = \\ln|x| + C$; $\\int e^{x}dx = e^{x} + C$; $\\int a^{x}dx = \\dfrac{a^{x}}{\\ln a} + C$", "**Lượng giác:** $\\int \\sin x\\,dx = -\\cos x + C$; $\\int \\cos x\\,dx = \\sin x + C$; $\\int \\dfrac{dx}{\\cos^{2}x} = \\tan x + C$; $\\int \\dfrac{dx}{\\sin^{2}x} = -\\cot x + C$", "**Newton – Leibniz:** $\\int_a^b f(x)dx = F(b) - F(a)$; cận trên trừ cận dưới", "**Đạo hàm của tích (để kiểm tra nguyên hàm dạng $u(x)e^{x}$):** $(uv)' = u'v + uv'$; $[(ax + b)e^{x}]' = (ax + a + b)e^{x}$", "**Hạ bậc:** $\\sin^{2}x = \\dfrac{1 - \\cos 2x}{2}$, $\\cos^{2}x = \\dfrac{1 + \\cos 2x}{2}$; trên đoạn dài $\\pi$: $\\int \\sin^{2}x\\,dx = \\int \\cos^{2}x\\,dx = \\dfrac{\\pi}{2}$", "**Hàm luỹ thừa trên $[0; 1]$:** $\\int_0^1 x^{n}dx = \\dfrac{1}{n + 1}$; $\\int_{x_1}^{x_2} (x - x_1)(x_2 - x)dx = \\dfrac{(x_2 - x_1)^{3}}{6}$", "**Chu kì:** $\\int_0^{n\\pi} |\\sin x|dx = \\int_0^{n\\pi} |\\cos x|dx = 2n$; $\\int_0^{\\pi}\\sin x\\,dx = 2$", "**Hàm lẻ / tịnh tiến:** hai phần diện tích của đồ thị hàm bậc ba bằng nhau khi tâm đối xứng (điểm uốn) nằm trên $Ox$; tịnh tiến theo $Ox$ không đổi diện tích", "**Chuyển động:** $v(t) = \\int a(t)dt$, $s = \\int_a^b |v(t)|dt$; xe dừng khi $v = 0$; đuổi kịp khi quãng đường bằng nhau", "**Cực trị diện tích:** viết $S$ theo tham số, đạo hàm theo cận $\\left(\\int_a^{t} g(x)dx\\right)' = g(t)$, hoặc đưa về tam thức bậc hai", "**Vành khăn:** $V = \\pi\\int_a^b (f^{2} - g^{2})dx$; **mặt cắt:** $V = \\int_a^b S(x)dx$; **dây cung** của đường tròn bán kính $R$ tại hoành độ $x$: $2\\sqrt{R^{2} - x^{2}}$"]}]}});
/* Lớp 8 – Chương IV. Định lí Thalès, Chương IX. Tam giác đồng dạng (web bản 121 – 28/11/2026) */
Object.assign(window.VG_HETHONG = window.VG_HETHONG || {}, {"8|3": {"ten": "Chương IV. Định lí Thalès", "sgk": "Toán 8 – Kết nối tri thức với cuộc sống, tập một", "bai": [{"t": "Bài 15. Định lí Thalès trong tam giác", "l": ["**Tỉ số hai đoạn thẳng:** tỉ số độ dài của chúng theo cùng một đơn vị đo; $\\dfrac{AB}{CD}$ không phụ thuộc đơn vị", "**Đoạn thẳng tỉ lệ:** $AB$, $CD$ tỉ lệ với $A'B'$, $C'D'$ khi $\\dfrac{AB}{CD} = \\dfrac{A'B'}{C'D'}$ (tương đương $AB \\cdot C'D' = CD \\cdot A'B'$)", "**Định lí Thalès:** nếu đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ: $MN \\parallel BC$ thì $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$, $\\dfrac{AM}{MB} = \\dfrac{AN}{NC}$, $\\dfrac{MB}{AB} = \\dfrac{NC}{AC}$", "**Định lí Thalès đảo:** nếu đường thẳng cắt hai cạnh của tam giác và định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ thì đường thẳng đó song song với cạnh còn lại", "**Hệ quả:** đường thẳng cắt hai cạnh (hoặc phần kéo dài hai cạnh) của tam giác và song song với cạnh còn lại thì tạo thành tam giác mới có ba cạnh tương ứng tỉ lệ: $\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$", "**Lưu ý:** cặp cạnh tương ứng phải cùng xuất phát từ đỉnh chung $A$; đoạn $MN$ (song song) chỉ dùng được trong tỉ lệ có $AB$, $AC$, không dùng với $MB$, $NC$"]}, {"t": "Bài 16. Đường trung bình của tam giác", "l": ["**Định nghĩa:** đường trung bình của tam giác là đoạn thẳng nối trung điểm hai cạnh của tam giác; mỗi tam giác có ba đường trung bình", "**Định lí:** đường trung bình của tam giác song song với cạnh thứ ba và bằng nửa cạnh ấy: $M$, $N$ là trung điểm $AB$, $AC$ thì $MN \\parallel BC$, $MN = \\dfrac{BC}{2}$", "**Đảo lại:** đường thẳng đi qua trung điểm một cạnh của tam giác và song song với cạnh thứ hai thì đi qua trung điểm cạnh thứ ba", "**Ba đường trung bình** chia tam giác thành bốn tam giác bằng nhau; chu vi tam giác tạo bởi ba đường trung bình bằng nửa chu vi tam giác ban đầu", "**Lưu ý:** trong tứ giác, nối trung điểm các cạnh liên tiếp được hình bình hành (dùng đường trung bình của hai tam giác chung đường chéo)"]}, {"t": "Bài 17. Tính chất đường phân giác của tam giác", "l": ["**Định lí:** trong tam giác, đường phân giác của một góc chia cạnh đối diện thành hai đoạn thẳng tỉ lệ với hai cạnh kề hai đoạn ấy: $AD$ là phân giác của $\\widehat{BAC}$ thì $\\dfrac{DB}{DC} = \\dfrac{AB}{AC}$", "**Tính độ dài:** $DB = \\dfrac{BC \\cdot AB}{AB + AC}$, $DC = \\dfrac{BC \\cdot AC}{AB + AC}$ (tính chất dãy tỉ số bằng nhau)", "**Lưu ý:** viết đúng thứ tự — đoạn kề $B$ ứng với cạnh $AB$, đoạn kề $C$ ứng với cạnh $AC$; tam giác cân tại $A$ thì $D$ là trung điểm $BC$"]}, {"t": "⭐ Hay dùng khi làm bài", "l": ["**Tìm đoạn chưa biết:** viết tỉ lệ thức từ Thalès rồi nhân chéo: $\\dfrac{a}{b} = \\dfrac{c}{d}$ thì $a \\cdot d = b \\cdot c$", "**Tính chất dãy tỉ số bằng nhau:** $\\dfrac{a}{b} = \\dfrac{c}{d} = \\dfrac{a + c}{b + d} = \\dfrac{a - c}{b - d}$ – dùng khi biết tổng hoặc hiệu hai đoạn", "**Chia đoạn theo tỉ số $m : n$:** đoạn dài $L$ được chia thành $\\dfrac{mL}{m + n}$ và $\\dfrac{nL}{m + n}$", "**Hình thang** $AB \\parallel CD$: đường thẳng song song hai đáy cắt hai cạnh bên theo cùng tỉ số; kẻ thêm đường chéo để dùng Thalès trong hai tam giác", "**Đường trung bình hình thang** (qua trung điểm hai cạnh bên): song song hai đáy và bằng $\\dfrac{AB + CD}{2}$ (chứng minh bằng đường trung bình của hai tam giác)", "**Kẻ thêm đường song song:** muốn tính tỉ số trên một đường thẳng, kẻ qua một điểm đường song song với đường thẳng khác để tạo cặp tam giác có Thalès", "**Đo khoảng cách không tới được:** dựng hai đường song song (hoặc hai tam giác có cạnh song song) rồi dùng hệ quả Thalès", "**Phân giác + Thalès:** $\\dfrac{DB}{DC} = \\dfrac{AB}{AC}$ kết hợp đường song song qua $D$ để tính đoạn trên cạnh còn lại"]}]}, "8|8": {"ten": "Chương IX. Tam giác đồng dạng", "sgk": "Toán 8 – Kết nối tri thức với cuộc sống, tập hai", "bai": [{"t": "Bài 33. Hai tam giác đồng dạng", "l": ["**Định nghĩa:** $\\triangle A'B'C' \\backsim \\triangle ABC$ nếu $\\widehat{A'} = \\widehat{A}$, $\\widehat{B'} = \\widehat{B}$, $\\widehat{C'} = \\widehat{C}$ và $\\dfrac{A'B'}{AB} = \\dfrac{B'C'}{BC} = \\dfrac{C'A'}{CA} = k$; $k$ là tỉ số đồng dạng", "**Thứ tự đỉnh:** kí hiệu viết theo đúng thứ tự các đỉnh tương ứng ($A' \\to A$, $B' \\to B$, $C' \\to C$)", "**Tính chất:** mỗi tam giác đồng dạng với chính nó; $\\triangle A'B'C' \\backsim \\triangle ABC$ tỉ số $k$ thì $\\triangle ABC \\backsim \\triangle A'B'C'$ tỉ số $\\dfrac{1}{k}$; bắc cầu: $\\triangle A'B'C' \\backsim \\triangle A''B''C''$ và $\\triangle A''B''C'' \\backsim \\triangle ABC$ thì $\\triangle A'B'C' \\backsim \\triangle ABC$", "**Định lí:** đường thẳng cắt hai cạnh của tam giác và song song với cạnh còn lại thì tạo thành một tam giác mới đồng dạng với tam giác đã cho (đúng cả khi cắt phần kéo dài hai cạnh)", "**Lưu ý:** hai tam giác bằng nhau là hai tam giác đồng dạng với tỉ số $k = 1$"]}, {"t": "Bài 34. Ba trường hợp đồng dạng của hai tam giác", "l": ["**Cạnh – cạnh – cạnh (c.c.c):** $\\dfrac{A'B'}{AB} = \\dfrac{B'C'}{BC} = \\dfrac{C'A'}{CA}$ thì $\\triangle A'B'C' \\backsim \\triangle ABC$", "**Cạnh – góc – cạnh (c.g.c):** $\\dfrac{A'B'}{AB} = \\dfrac{A'C'}{AC}$ và $\\widehat{A'} = \\widehat{A}$ (góc xen giữa) thì $\\triangle A'B'C' \\backsim \\triangle ABC$", "**Góc – góc (g.g):** $\\widehat{A'} = \\widehat{A}$ và $\\widehat{B'} = \\widehat{B}$ thì $\\triangle A'B'C' \\backsim \\triangle ABC$", "**Lưu ý:** c.g.c đòi hỏi góc bằng nhau phải **xen giữa** hai cặp cạnh tỉ lệ; khi hai tam giác chung một góc, cặp cạnh tương ứng thường là cặp **chéo** ($AD$ ứng với $AC$, $AE$ ứng với $AB$)"]}, {"t": "Bài 35. Định lí Pythagore và ứng dụng", "l": ["**Định lí Pythagore:** trong tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông: $\\widehat{A} = 90^\\circ$ thì $BC^2 = AB^2 + AC^2$", "**Định lí Pythagore đảo:** tam giác có bình phương một cạnh bằng tổng bình phương hai cạnh kia thì tam giác đó vuông (góc vuông đối diện cạnh lớn nhất)", "**Tính cạnh góc vuông:** $AB^2 = BC^2 - AC^2$", "**Ứng dụng:** đường chéo hình chữ nhật $d = \\sqrt{a^2 + b^2}$; đường chéo hình vuông cạnh $a$ là $a\\sqrt{2}$; khoảng cách hai điểm trên lưới ô vuông, trên mặt phẳng toạ độ: $\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$", "**Bộ ba Pythagore hay gặp:** $(3; 4; 5)$, $(5; 12; 13)$, $(8; 15; 17)$, $(7; 24; 25)$, $(20; 21; 29)$ và các bội của chúng"]}, {"t": "Bài 36. Các trường hợp đồng dạng của hai tam giác vuông", "l": ["**Từ tam giác thường:** hai tam giác vuông đồng dạng nếu có **một góc nhọn bằng nhau**, hoặc **hai cạnh góc vuông tỉ lệ**", "**Trường hợp đặc biệt:** cạnh huyền và một cạnh góc vuông của tam giác vuông này tỉ lệ với cạnh huyền và một cạnh góc vuông của tam giác vuông kia thì hai tam giác đồng dạng", "**Tỉ số đường cao, diện tích:** $\\triangle A'B'C' \\backsim \\triangle ABC$ tỉ số $k$ thì tỉ số hai đường cao tương ứng bằng $k$, tỉ số hai diện tích bằng $k^2$: $\\dfrac{S_{A'B'C'}}{S_{ABC}} = k^2$", "**Lưu ý:** tỉ số chu vi, tỉ số hai trung tuyến tương ứng, hai đường phân giác tương ứng cũng bằng $k$"]}, {"t": "Bài 37. Hình đồng dạng", "l": ["**Hình đồng dạng phối cảnh:** hình $H'$ là hình đồng dạng phối cảnh (hình vị tự) của hình $H$ với tâm $O$, tỉ số $k > 0$ nếu mỗi điểm $M'$ của $H'$ ứng với điểm $M$ của $H$ sao cho $O$, $M$, $M'$ thẳng hàng, $M'$ cùng phía $M$ đối với $O$ và $OM' = k \\cdot OM$", "**Hình đồng dạng:** hình $H$ đồng dạng với hình $H'$ nếu có một hình đồng dạng phối cảnh của $H$ bằng $H'$; hai hình đồng dạng là phóng to (hoặc thu nhỏ) của nhau", "**Tính chất:** hình đồng dạng phối cảnh tỉ số $k$ thì mọi đoạn thẳng nhân với $k$, góc giữ nguyên, diện tích nhân với $k^2$", "**Ví dụ:** hai hình vuông, hai tam giác đều, hai đường tròn luôn đồng dạng; hai hình chữ nhật đồng dạng khi tỉ số hai kích thước (dài : rộng) bằng nhau"]}, {"t": "⭐ Hay dùng khi làm bài", "l": ["**Ghép đỉnh tương ứng:** đỉnh có góc bằng nhau ứng với nhau; đỉnh chung của hai cạnh ứng với đỉnh chung của hai cạnh tương ứng", "**Hai tam giác chung góc $A$:** $\\widehat{ADE} = \\widehat{ACB}$ hoặc $AD \\cdot AB = AE \\cdot AC$ thì $\\triangle ADE \\backsim \\triangle ACB$ (cặp chéo)", "**Hai góc cùng phụ với một góc thì bằng nhau** – cách tìm góc nhọn bằng nhau trong các tam giác vuông", "**Tam giác vuông tại $A$, đường cao $AH$:** $\\triangle HBA \\backsim \\triangle ABC \\backsim \\triangle HAC$ cho $AB^2 = BH \\cdot BC$, $AC^2 = CH \\cdot BC$, $AH^2 = BH \\cdot HC$, $AH \\cdot BC = AB \\cdot AC$", "**Điểm $D$ trên $BC$ với $\\widehat{BAD} = \\widehat{C}$:** $\\triangle BAD \\backsim \\triangle BCA$ nên $AB^2 = BD \\cdot BC$", "**Trực tâm $H$ (đường cao $BD$, $CE$):** $\\triangle HEB \\backsim \\triangle HDC$ cho $HB \\cdot HD = HC \\cdot HE$; $BH \\cdot BD + CH \\cdot CE = BC^2$", "**Hình thang** $AB \\parallel CD$, hai đường chéo cắt nhau tại $O$: $\\triangle OAB \\backsim \\triangle OCD$, $\\dfrac{OA}{OC} = \\dfrac{OB}{OD} = \\dfrac{AB}{CD}$; $S_{AOD} = S_{BOC}$, $S_{AOD}^2 = S_{AOB} \\cdot S_{COD}$", "**Diện tích:** $\\dfrac{S'}{S} = k^2$; biết tỉ số diện tích thì lấy căn để được tỉ số đồng dạng", "**Bài toán thực tế:** bóng nắng, gương phẳng, đo qua sông, cột đèn – tìm hai tam giác vuông có một góc nhọn bằng nhau (tia nắng song song, góc tới bằng góc phản xạ, góc đối đỉnh)", "**Đặt ẩn:** gọi đoạn cần tìm là $x$, lập tỉ lệ thức hoặc dùng Pythagore để có phương trình, giải rồi đối chiếu điều kiện $x > 0$"]}]}});
/* Lớp 11 – Chương IV. Quan hệ song song trong không gian (11|3) – web bản 133 – 29/11/2026 */
Object.assign(window.VG_HETHONG = window.VG_HETHONG || {}, {"11|3": {"ten": "Chương IV. Quan hệ song song trong không gian", "sgk": "Toán 11 – Kết nối tri thức với cuộc sống, tập một", "bai": [{"t": "Bài 10. Đường thẳng và mặt phẳng trong không gian", "l": ["**Tính chất thừa nhận 1:** có một và chỉ một đường thẳng đi qua hai điểm phân biệt", "**Tính chất thừa nhận 2:** có một và chỉ một mặt phẳng đi qua ba điểm không thẳng hàng", "**Tính chất thừa nhận 3:** nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó ($d \\subset (P)$)", "**Tính chất thừa nhận 4:** tồn tại bốn điểm không cùng thuộc một mặt phẳng (bốn điểm không đồng phẳng)", "**Tính chất thừa nhận 5:** nếu hai mặt phẳng phân biệt có một điểm chung thì chúng còn có một điểm chung khác nữa, tức là có một đường thẳng chung duy nhất – **giao tuyến**", "**Tính chất thừa nhận 6:** trên mỗi mặt phẳng, các kết quả đã biết của hình học phẳng đều đúng", "**Cách xác định mặt phẳng:** qua ba điểm không thẳng hàng $(ABC)$; qua một đường thẳng $d$ và một điểm $A \\notin d$; qua hai đường thẳng cắt nhau", "**Tìm giao tuyến:** tìm hai điểm chung phân biệt $A$, $B$ của hai mặt phẳng thì $(P) \\cap (Q) = AB$; điểm chung thường là giao của hai đường thẳng lần lượt nằm trong hai mặt phẳng", "**Tìm giao điểm của $d$ và $(P)$:** chọn mặt phẳng phụ $(Q) \\supset d$, tìm $\\Delta = (Q) \\cap (P)$, giao điểm của $d$ và $\\Delta$ là giao điểm cần tìm", "**Ba điểm thẳng hàng:** chỉ ra ba điểm cùng thuộc hai mặt phẳng phân biệt (chúng nằm trên giao tuyến)", "**Hình chóp đáy $n$ giác:** $n + 1$ đỉnh, $2n$ cạnh ($n$ cạnh bên, $n$ cạnh đáy), $n + 1$ mặt ($n$ mặt bên tam giác, 1 mặt đáy); **tứ diện**: 4 đỉnh, 6 cạnh, 4 mặt tam giác; tứ diện đều có 6 cạnh bằng nhau", "**Thiết diện:** đa giác tạo bởi các đoạn giao tuyến của mặt phẳng cắt với các mặt của hình chóp"]}, {"t": "Bài 11. Hai đường thẳng song song", "l": ["**Vị trí tương đối:** hai đường thẳng đồng phẳng thì cắt nhau, song song hoặc trùng nhau; không đồng phẳng thì **chéo nhau**", "**Hai đường thẳng song song:** cùng nằm trong một mặt phẳng và không có điểm chung", "**Tính chất:** qua một điểm nằm ngoài một đường thẳng có một và chỉ một đường thẳng song song với đường thẳng đó", "**Định lí (giao tuyến của ba mặt phẳng):** ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến ấy hoặc đồng quy hoặc đôi một song song", "**Hệ quả:** hai mặt phẳng phân biệt lần lượt chứa hai đường thẳng song song thì giao tuyến (nếu có) song song với hai đường thẳng đó hoặc trùng với một trong hai đường thẳng đó", "**Định lí:** hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau", "**Lưu ý:** trên hình vẽ hai đoạn không cắt nhau chưa chắc song song – có thể chéo nhau"]}, {"t": "Bài 12. Đường thẳng và mặt phẳng song song", "l": ["**Vị trí tương đối của $a$ và $(P)$:** $a \\subset (P)$; $a$ cắt $(P)$ (đúng một điểm chung); $a \\parallel (P)$ (không có điểm chung)", "**Điều kiện:** $a \\not\\subset (P)$, $a \\parallel b$, $b \\subset (P)$ thì $a \\parallel (P)$", "**Tính chất:** $a \\parallel (P)$, $(Q) \\supset a$, $(Q) \\cap (P) = b$ thì $b \\parallel a$", "**Hệ quả:** hai mặt phẳng cắt nhau cùng song song với một đường thẳng thì giao tuyến của chúng song song với đường thẳng đó", "**Định lí:** cho hai đường thẳng chéo nhau, có duy nhất một mặt phẳng chứa đường thẳng này và song song với đường thẳng kia", "**Dựng thiết diện song song với $a$:** mặt phẳng cắt mọi mặt chứa $a$ theo giao tuyến song song với $a$"]}, {"t": "Bài 13. Hai mặt phẳng song song", "l": ["**Định nghĩa:** hai mặt phẳng song song khi chúng không có điểm chung", "**Điều kiện:** $(P)$ chứa hai đường thẳng cắt nhau $a$, $b$ cùng song song với $(Q)$ thì $(P) \\parallel (Q)$", "**Tính chất 1:** qua một điểm nằm ngoài một mặt phẳng có duy nhất một mặt phẳng song song với mặt phẳng đó", "**Tính chất 2:** $(P) \\parallel (Q)$ thì mọi đường thẳng nằm trong $(P)$ đều song song với $(Q)$", "**Tính chất 3:** $(R)$ cắt hai mặt phẳng song song $(P)$, $(Q)$ thì hai giao tuyến song song với nhau", "**Định lí Thalès trong không gian:** ba mặt phẳng đôi một song song chắn trên hai cát tuyến bất kì những đoạn thẳng tương ứng tỉ lệ: $\\dfrac{AB}{A'B'} = \\dfrac{BC}{B'C'} = \\dfrac{AC}{A'C'}$", "**Hình lăng trụ:** hai đáy là hai đa giác bằng nhau nằm trên hai mặt phẳng song song; các cạnh bên song song và bằng nhau; các mặt bên là hình bình hành", "**Hình hộp:** lăng trụ có đáy là hình bình hành; 6 mặt đều là hình bình hành; 4 đường chéo cắt nhau tại trung điểm của mỗi đường; hai mặt đối diện song song", "**Hình chóp cụt:** phần hình chóp nằm giữa đáy và một mặt phẳng song song với đáy; hai đáy có các cạnh tương ứng song song và tỉ lệ; các mặt bên là hình thang; các cạnh bên kéo dài đồng quy"]}, {"t": "Bài 14. Phép chiếu song song", "l": ["**Phép chiếu song song** lên $(P)$ theo phương $\\ell$ (không song song với $(P)$): mỗi điểm $M$ biến thành giao điểm $M'$ của $(P)$ với đường thẳng qua $M$ song song (hoặc trùng) với $\\ell$", "**Tính chất 1:** biến ba điểm thẳng hàng thành ba điểm thẳng hàng và không làm thay đổi thứ tự của chúng", "**Tính chất 2:** biến đường thẳng thành đường thẳng, tia thành tia, đoạn thẳng thành đoạn thẳng", "**Tính chất 3:** biến hai đường thẳng song song thành hai đường thẳng song song hoặc trùng nhau", "**Tính chất 4:** không làm thay đổi tỉ số độ dài của hai đoạn thẳng nằm trên hai đường thẳng song song hoặc cùng nằm trên một đường thẳng (trung điểm biến thành trung điểm, trọng tâm biến thành trọng tâm)", "**Hình biểu diễn:** tam giác – tam giác bất kì; hình bình hành (chữ nhật, thoi, vuông) – hình bình hành; hình thang $ABCD$ – hình thang có tỉ số hai đáy bằng $\\dfrac{AB}{CD}$; đường tròn – đường elip", "**Lưu ý:** phép chiếu song song không giữ độ dài, góc; hình chiếu của một đoạn có thể dài hơn hoặc ngắn hơn đoạn ban đầu"]}, {"t": "⭐ Hay dùng khi làm bài", "l": ["**Định lí Thalès (lớp 8):** $MN \\parallel BC$ ($M \\in AB$, $N \\in AC$) thì $\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$; đảo lại, $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$ thì $MN \\parallel BC$", "**Đường trung bình:** song song và bằng nửa cạnh thứ ba; đường trung bình hình thang bằng nửa tổng hai đáy", "**Trọng tâm:** $AG = \\dfrac{2}{3}AM$ ($AM$ trung tuyến); hai trọng tâm $G_1$, $G_2$ của hai tam giác chung cạnh thì $G_1G_2$ song song và bằng $\\dfrac{1}{3}$ đoạn nối hai đỉnh còn lại", "**Tỉ số bằng đường song song phụ:** muốn tính $\\dfrac{IB}{IC}$ khi $I = MN \\cap BC$, kẻ qua $C$ đường song song với cạnh chứa $M$, dùng Thalès hai lần", "**Menelaus (mở rộng, ngoài SGK):** đường thẳng cắt $BC$, $CA$, $AB$ tại $I$, $N$, $M$ thì $\\dfrac{IB}{IC} \\cdot \\dfrac{NC}{NA} \\cdot \\dfrac{MA}{MB} = 1$", "**Thiết diện song song với đáy hình chóp:** đồng dạng với đáy tỉ số $k = \\dfrac{SM}{SA}$, diện tích bằng $k^2$ lần diện tích đáy", "**Thiết diện tứ diện song song với $AB$, $CD$:** là hình bình hành; qua $M \\in AC$ với $\\dfrac{AM}{AC} = t$ thì hai cạnh bằng $(1 - t)AB$ và $t \\cdot CD$; qua trung điểm thì chu vi bằng $AB + CD$", "**Hình chóp đáy hình bình hành:** mặt phẳng cắt $SA$, $SB$, $SC$, $SD$ tại $M$, $N$, $P$, $Q$ thì $\\dfrac{SA}{SM} + \\dfrac{SC}{SP} = \\dfrac{SB}{SN} + \\dfrac{SD}{SQ}$ (mở rộng, chứng minh bằng Thalès qua giao điểm với $SO$)", "**Đường chéo hình hộp:** $AC'$ cắt $(A'BD)$, $(CB'D')$ tại hai điểm chia $AC'$ thành ba phần bằng nhau", "**Đếm mặt phẳng:** $n$ điểm không có 4 điểm đồng phẳng xác định $C_n^3$ mặt phẳng; mỗi nhóm $k$ điểm đồng phẳng làm giảm $C_k^3 - 1$ mặt phẳng", "**Bóng nắng:** tia nắng song song – dùng phép chiếu song song: vật song song mặt đất có bóng bằng nó; hai cọc thẳng đứng có tỉ số chiều cao bằng tỉ số độ dài bóng"]}]}});
/* Lớp 11 – Chương V. Giới hạn. Hàm số liên tục (11|4) – web bản 135 – 29/11/2026 */
Object.assign(window.VG_HETHONG = window.VG_HETHONG || {}, {"11|4": {"ten": "Chương V. Giới hạn. Hàm số liên tục", "sgk": "Toán 11 – Kết nối tri thức với cuộc sống, tập một", "bai": [{"t": "Bài 15. Giới hạn của dãy số", "l": ["**Định nghĩa giới hạn 0:** dãy $(u_n)$ có giới hạn $0$ (viết $\\lim u_n = 0$) nếu $|u_n|$ nhỏ hơn một số dương bé tuỳ ý, kể từ một số hạng nào đó trở đi", "**Giới hạn hữu hạn:** $\\lim u_n = a$ khi $\\lim (u_n - a) = 0$", "**Giới hạn cơ bản:** $\\lim \\dfrac{1}{n^k} = 0$ ($k$ nguyên dương); $\\lim q^n = 0$ khi $|q| < 1$; $\\lim c = c$", "**Phép toán:** nếu $\\lim u_n = a$, $\\lim v_n = b$ thì $\\lim (u_n \\pm v_n) = a \\pm b$, $\\lim (u_n v_n) = ab$, $\\lim \\dfrac{u_n}{v_n} = \\dfrac{a}{b}$ ($b \\ne 0$)", "**Căn thức:** nếu $u_n \\ge 0$ và $\\lim u_n = a$ thì $a \\ge 0$ và $\\lim \\sqrt{u_n} = \\sqrt{a}$", "**Giới hạn vô cực:** $\\lim n^k = +\\infty$; $\\lim q^n = +\\infty$ khi $q > 1$; nếu $\\lim |u_n| = +\\infty$ thì $\\lim \\dfrac{1}{u_n} = 0$", "**Quy tắc vô cực:** $\\lim u_n = a$, $\\lim v_n = \\pm\\infty$ thì $\\lim \\dfrac{u_n}{v_n} = 0$; $\\lim u_n = a > 0$, $\\lim v_n = 0$, $v_n > 0$ thì $\\lim \\dfrac{u_n}{v_n} = +\\infty$; $\\lim u_n = +\\infty$, $\\lim v_n = a > 0$ thì $\\lim u_n v_n = +\\infty$", "**Cấp số nhân lùi vô hạn:** cấp số nhân có công bội $|q| < 1$; tổng $S = u_1 + u_1 q + u_1 q^2 + \\dots = \\dfrac{u_1}{1 - q}$", "**Số thập phân vô hạn tuần hoàn:** $0{,}(a) = \\dfrac{a}{9}$, $0{,}(ab) = \\dfrac{ab}{99}$, $0{,}(abc) = \\dfrac{abc}{999}$ (viết thành tổng cấp số nhân lùi vô hạn)"]}, {"t": "Bài 16. Giới hạn của hàm số", "l": ["**Giới hạn hữu hạn tại một điểm:** $\\lim\\limits_{x \\to x_0} f(x) = L$ nếu với mọi dãy $x_n \\to x_0$ ($x_n \\ne x_0$) thì $f(x_n) \\to L$", "**Giới hạn cơ bản:** $\\lim\\limits_{x \\to x_0} c = c$, $\\lim\\limits_{x \\to x_0} x = x_0$; đa thức, phân thức (xác định tại $x_0$), căn thức: thay trực tiếp $x = x_0$", "**Phép toán:** giới hạn của tổng, hiệu, tích, thương (mẫu khác 0), căn bậc hai bằng tổng, hiệu, tích, thương, căn các giới hạn", "**Giới hạn một bên:** $\\lim\\limits_{x \\to x_0} f(x) = L \\Leftrightarrow \\lim\\limits_{x \\to x_0^-} f(x) = \\lim\\limits_{x \\to x_0^+} f(x) = L$", "**Giới hạn tại vô cực:** $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{c}{x^k} = 0$; $\\lim\\limits_{x \\to +\\infty} x^k = +\\infty$; $\\lim\\limits_{x \\to -\\infty} x^k = +\\infty$ ($k$ chẵn), $-\\infty$ ($k$ lẻ)", "**Giới hạn vô cực một bên:** $\\lim\\limits_{x \\to a^+} \\dfrac{1}{x - a} = +\\infty$, $\\lim\\limits_{x \\to a^-} \\dfrac{1}{x - a} = -\\infty$", "**Quy tắc dấu:** $\\lim f = L \\ne 0$, $\\lim g = 0$ thì $\\lim \\dfrac{f}{g} = \\pm\\infty$, dấu theo dấu của $L$ và dấu của $g(x)$; $\\lim f = \\pm\\infty$, $\\lim g = L \\ne 0$ thì $\\lim fg = \\pm\\infty$", "**Khử dạng $\\dfrac{0}{0}$:** phân tích tử, mẫu thành nhân tử chứa $(x - x_0)$ rồi rút gọn; có căn thì nhân liên hợp trước", "**Khử dạng $\\dfrac{\\infty}{\\infty}$:** chia tử và mẫu cho luỹ thừa cao nhất của $x$; chú ý $\\sqrt{x^2} = |x|$ (bằng $-x$ khi $x \\to -\\infty$)", "**Khử dạng $\\infty - \\infty$, $0 \\cdot \\infty$:** nhân liên hợp hoặc quy đồng để đưa về phân thức"]}, {"t": "Bài 17. Hàm số liên tục", "l": ["**Liên tục tại một điểm:** $f$ liên tục tại $x_0$ khi $\\lim\\limits_{x \\to x_0} f(x) = f(x_0)$", "**Liên tục trên khoảng:** liên tục tại mọi điểm của khoảng; **trên đoạn** $[a; b]$: liên tục trên $(a; b)$ và $\\lim\\limits_{x \\to a^+} f(x) = f(a)$, $\\lim\\limits_{x \\to b^-} f(x) = f(b)$", "**Hàm sơ cấp:** đa thức liên tục trên $\\mathbb{R}$; phân thức hữu tỉ, căn thức, lượng giác liên tục trên từng khoảng của tập xác định", "**Phép toán:** tổng, hiệu, tích, thương (mẫu khác 0) của các hàm liên tục tại $x_0$ là hàm liên tục tại $x_0$", "**Hàm nhiều công thức:** xét riêng từng khoảng (hàm sơ cấp) và tại điểm nối: giới hạn trái = giới hạn phải = giá trị hàm", "**Tính chất giá trị trung gian:** $f$ liên tục trên $[a; b]$ và $f(a) f(b) < 0$ thì phương trình $f(x) = 0$ có ít nhất một nghiệm trong $(a; b)$"]}, {"t": "⭐ Hay dùng khi làm bài", "l": ["**Phân thức tại vô cực:** bậc tử < bậc mẫu thì giới hạn $0$; bằng nhau thì tỉ số hệ số cao nhất; lớn hơn thì $\\pm\\infty$ (dấu theo hệ số cao nhất và dấu của $x$)", "**Liên hợp bậc hai:** $\\sqrt{A} - B = \\dfrac{A - B^2}{\\sqrt{A} + B}$; **bậc ba:** $\\sqrt[3]{A} - B = \\dfrac{A - B^3}{\\sqrt[3]{A^2} + B\\sqrt[3]{A} + B^2}$", "**Kết quả hay gặp:** $\\lim\\limits_{x \\to +\\infty} (\\sqrt{x^2 + ax} - x) = \\dfrac{a}{2}$; $\\lim\\limits_{x \\to +\\infty} (\\sqrt[3]{x^3 + ax^2} - x) = \\dfrac{a}{3}$; $\\lim\\limits_{x \\to 0} \\dfrac{\\sqrt{1 + ax} - 1}{x} = \\dfrac{a}{2}$; $\\lim\\limits_{x \\to 0} \\dfrac{\\sqrt[3]{1 + ax} - 1}{x} = \\dfrac{a}{3}$", "**Hằng đẳng thức:** $x^n - a^n = (x - a)(x^{n-1} + x^{n-2}a + \\dots + a^{n-1})$, nên $\\lim\\limits_{x \\to a} \\dfrac{x^n - a^n}{x - a} = n a^{n-1}$", "**Giới hạn hữu hạn mà mẫu dần tới 0** thì tử phải dần tới 0 (dùng để tìm tham số, tìm $\\lim f(x)$ của hàm ẩn)", "**Hàm ẩn:** biết $\\lim\\limits_{x \\to a} \\dfrac{f(x) - b}{x - a} = c$ thì có thể chọn $f(x) = b + c(x - a)$ để thử nhanh đáp án", "**Tổng sai phân:** $\\dfrac{1}{k(k + d)} = \\dfrac{1}{d}\\left(\\dfrac{1}{k} - \\dfrac{1}{k + d}\\right)$; **tổng $1 + 2 + \\dots + n = \\dfrac{n(n + 1)}{2}$**, $1^2 + \\dots + n^2 = \\dfrac{n(n + 1)(2n + 1)}{6}$", "**Dãy truy hồi** $u_{n+1} = qu_n + c$ ($|q| < 1$): $\\lim u_n = \\dfrac{c}{1 - q}$ (đặt $v_n = u_n - L$ là cấp số nhân)", "**Bóng nảy:** quãng đường $= h + 2\\cdot\\dfrac{hq}{1 - q}$ ($q$: tỉ số độ cao); hình lồng nhau nối trung điểm: diện tích giảm theo tỉ số $\\dfrac{1}{2}$ (hình vuông), $\\dfrac{1}{4}$ (tam giác)", "**Đếm nghiệm:** lập bảng giá trị tại các số nguyên; mỗi khoảng đổi dấu có ít nhất một nghiệm; đa thức bậc $n$ có không quá $n$ nghiệm", "**Phương trình chứa tham số luôn có nghiệm:** chọn các điểm làm triệt tiêu biểu thức chứa tham số rồi xét dấu", "**L'Hôpital (mở rộng, chỉ để thử đáp án trắc nghiệm):** dạng $\\dfrac{0}{0}$: $\\lim \\dfrac{f}{g} = \\lim \\dfrac{f'}{g'}$"]}]}});
