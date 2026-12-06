/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – BÍ KÍP THẦY PHÙNG (bản 13 – 23/11/2026: thêm bí cảnh Lớp 11 · Hàm số mũ và lôgarit)
   Mỗi bí cảnh (lớp|chương) có 10 bí kíp, ứng với 10 cảnh giới (Luyện Khí → Phi Thăng).
   Học sinh mở bằng nút 🧭 Bí kíp → 👨‍🏫 Thầy mách ngay trong khung câu hỏi.
   Thầy muốn sửa / thêm bí kíp: chỉ cần sửa chữ trong dấu String.raw`...` bên dưới.
   Công thức viết giữa hai dấu $...$ (LaTeX), chữ đậm viết **...**.
   ===================================================================== */
(function () {
  "use strict";
  const r = String.raw;
  window.VG_BIKIP = {
    /* ---------------- LỚP 4 (Tiểu Linh Giới) ---------------- */
    "4|0": [
      r`Viết số: đọc lần lượt **chục nghìn – nghìn – trăm – chục – đơn vị**. Hàng nào không có thì viết **chữ số 0**, đừng bỏ trống!`,
      r`Muốn biết số chẵn hay lẻ chỉ cần nhìn **chữ số cuối cùng**: 0, 2, 4, 6, 8 là chẵn; 1, 3, 5, 7, 9 là lẻ.`,
      r`Làm tròn: nhìn **chữ số ngay bên phải** hàng cần làm tròn. Bé hơn 5 thì giữ nguyên, từ 5 trở lên thì cộng thêm 1, các chữ số phía sau thành 0.`,
      r`Đặt tính **thẳng cột**, tính từ phải sang trái, nhớ "nhớ" hoặc "mượn". Làm xong thử lại: hiệu + số trừ = số bị trừ.`,
      r`Thay chữ bằng số rồi tính: **trong ngoặc trước**, nhân chia trước, cộng trừ sau. Chu vi hình chữ nhật nhớ **nhân 2**!`,
      r`Tìm số ở dấu ?: số hạng = tổng − số hạng kia; thừa số = tích : thừa số kia; số bị chia = thương × số chia.`,
      r`Bài toán có lời: **tóm tắt bằng sơ đồ**. Nhiều hơn → cộng, ít hơn → trừ, gấp → nhân. Tìm từng số trung gian rồi mới tìm cái đề hỏi.`,
      r`Lập số lớn nhất: chữ số lớn đứng trước. Muốn số **chẵn (lẻ)** thì chọn chữ số hàng đơn vị trước, rồi xếp các chữ số còn lại.`,
      r`Bài có ba bước: đọc kĩ "ít hơn **ai**", "gấp **ai**". Cẩn thận chữ "nhiều hơn bao nhiêu" – phải tìm đủ hai số rồi mới trừ.`,
      r`VDC: số các số cách đều = (cuối − đầu) : khoảng cách + 1; tổng = (đầu + cuối) × số số hạng : 2. Ba số chẵn liên tiếp: số giữa = tổng : 3.`
    ],
    /* ---------------- LỚP 6 ---------------- */
    "6|0": [
      r`Kí hiệu $\in$ đọc là "thuộc": chỉ cần dò xem số đó **có nằm trong dấu ngoặc nhọn** hay không. Phần tử phải viết cách nhau bởi dấu "$;$".`,
      r`Đếm phần tử của $\{x \in \mathbb N \mid a \le x \le b\}$: lấy **$b - a + 1$**. Nhớ: $\mathbb N$ có số 0, còn $\mathbb N^*$ thì **không** có số 0.`,
      r`Giá trị của một chữ số = chữ số đó **nhân với giá trị hàng** của nó (hàng trăm nhân 100…). Số La Mã: I=1, V=5, X=10; chữ nhỏ đứng trước chữ lớn là **trừ**.`,
      r`Đếm số tự nhiên từ $a$ đến $b$: **$b - a + 1$**; dấu "$<$" thì bớt đầu mút đó. Chỉ đếm số chẵn: chia khoảng cách cho 2 rồi cộng 1.`,
      r`Tính nhanh: **ghép cặp tròn chục, tròn trăm** ($65 + 35 = 100$), hoặc **đặt thừa số chung**: $a \cdot b + a \cdot c = a(b + c)$.`,
      r`Tìm $x$: đi **ngược từ ngoài vào trong**. Muốn tìm số hạng thì lấy tổng trừ số hạng kia; tìm thừa số thì lấy tích chia thừa số kia. Làm xong **thay lại để thử**.`,
      r`$a^m \cdot a^n = a^{m+n}$, $a^m : a^n = a^{m-n}$: **cùng cơ số** mới được cộng/trừ số mũ. $a^n$ là $n$ thừa số $a$, **không phải** $a \cdot n$.`,
      r`Thứ tự: **ngoặc tròn → vuông → nhọn**; trong ngoặc: **luỹ thừa → nhân, chia → cộng, trừ**. Viết từng dòng một, không làm tắt hai bước một lúc.`,
      r`$a^x = a^n$ thì $x = n$: đưa vế phải về **cùng cơ số** ($125 = 5^3$). Có hệ số phía trước thì **chia hệ số trước** rồi mới so số mũ.`,
      r`Dãy cách đều: **Số số hạng = (cuối − đầu) : khoảng cách + 1**; **Tổng = (đầu + cuối) × số số hạng : 2**. Đánh số trang: tách ra trang 1 chữ số, 2 chữ số, 3 chữ số.`
    ],
    "6|1": [
      r`Chia hết cho 2: tận cùng **0, 2, 4, 6, 8**; cho 5: tận cùng **0 hoặc 5**; cho cả 2 và 5: tận cùng **0**.`,
      r`Chia hết cho 3 (cho 9): **tổng các chữ số** chia hết cho 3 (cho 9). Chia hết cho 9 thì chắc chắn chia hết cho 3, nhưng ngược lại thì không.`,
      r`Đếm ước: liệt kê **theo cặp** $a = d \cdot \frac ad$ đến khi hai số gặp nhau. Bội của $a$ nhỏ hơn $N$: $0, a, 2a, \ldots$ – nhớ đếm cả **số 0**.`,
      r`Số nguyên tố chỉ có **2 ước** là 1 và chính nó. **0 và 1 không phải số nguyên tố**; **2** là số nguyên tố chẵn duy nhất. Thử chia cho 2, 3, 5, 7 là đủ với số nhỏ hơn 100.`,
      r`Phân tích ra thừa số nguyên tố: **chia liên tiếp từ số nguyên tố nhỏ nhất** (2, 3, 5, 7…). Nếu $n = p^a q^b r^c$ thì số ước là **$(a+1)(b+1)(c+1)$**.`,
      r`ƯCLN: lấy các thừa số nguyên tố **chung** với số mũ **nhỏ nhất**. Số ước chung của $a, b$ = **số ước của ƯCLN$(a, b)$**.`,
      r`BCNN: lấy **tất cả** thừa số nguyên tố (chung và riêng) với số mũ **lớn nhất**. Mẹo: $\text{ƯCLN}(a,b) \cdot \text{BCNN}(a,b) = a \cdot b$.`,
      r`Tính chất chia hết của tổng: **từng số hạng** chia hết thì tổng chia hết; có đúng **một** số hạng không chia hết thì tổng **không** chia hết. Không cần tính tổng!`,
      r`"Chia đều **nhiều nhất** thành bao nhiêu phần" → **ƯCLN**. Lấy ƯCLN xong, chia từng loại cho ƯCLN để biết mỗi phần có bao nhiêu.`,
      r`"Xếp hàng 8, 5, 10 đều vừa đủ" → số đó là **bội chung**. "Đều **thiếu 1**" → số đó **cộng 1** là bội chung; "đều **thừa 1**" → **trừ 1**. Rồi chọn bội nằm trong khoảng đề cho.`
    ],
    /* ---------------- LỚP 7 ---------------- */
    "7|0": [
      r`Số đối của $a$ là $-a$ (cộng lại bằng 0). Đổi số thập phân ra phân số: $1{,}25 = \frac{125}{100}$ rồi **rút gọn tối giản**.`,
      r`So sánh: **số âm < 0 < số dương**. Hai phân số dương: quy đồng **cùng mẫu dương** rồi so tử. Hai số âm: số nào có giá trị tuyệt đối **lớn hơn thì nhỏ hơn**.`,
      r`Trục số: đếm xem **một đơn vị được chia thành mấy phần** bằng nhau → đó là mẫu số. Điểm bên trái điểm 0 là số âm.`,
      r`Cộng trừ số hữu tỉ: đưa về **phân số cùng mẫu dương**. Trừ một số âm là **cộng số đối**: $a - (-b) = a + b$.`,
      r`Chia cho một phân số = **nhân với nghịch đảo**. Dấu: (+)(−) = (−), (−)(−) = (+). Rút gọn **chéo** trước khi nhân cho số nhỏ.`,
      r`$\left(\frac ab\right)^n = \frac{a^n}{b^n}$. Số âm mũ **lẻ** thì ra âm, mũ **chẵn** thì ra dương. $x^m \cdot x^n = x^{m+n}$.`,
      r`Tìm $x$: chuyển vế **đổi dấu**; $x : a = b$ thì $x = a \cdot b$; $a - x = b$ thì $x = a - b$. Thay $x$ vừa tìm vào đề để kiểm tra.`,
      r`Tính nhanh: tìm **thừa số chung** $a \cdot b + a \cdot c = a(b + c)$. Nhân chia trước, cộng trừ sau; để kết quả là **phân số tối giản**.`,
      r`$X^2 = k^2$ thì $X = k$ **hoặc** $X = -k$ – đừng quên nghiệm âm! "Tổng các giá trị" thì cộng **cả hai** nghiệm.`,
      r`Bài toán phần trăm, phân số: "bán $\frac12$ **số còn lại**" thì phải tính **số còn lại trước**. Vẽ sơ đồ đoạn thẳng là ra ngay.`
    ],
    "7|1": [
      r`$\sqrt{a} = b$ khi $b \ge 0$ và $b^2 = a$. Thuộc lòng bình phương từ $11^2 = 121$ đến $20^2 = 400$ là tính nhẩm siêu nhanh.`,
      r`Số vô tỉ = số thập phân **vô hạn không tuần hoàn**, ví dụ $\sqrt2, \sqrt3, \pi$. $\sqrt n$ với $n$ **không phải số chính phương** là số vô tỉ.`,
      r`$|a| = a$ nếu $a \ge 0$; $|a| = -a$ nếu $a < 0$. Giá trị tuyệt đối **luôn không âm** – nó là khoảng cách từ $a$ đến 0.`,
      r`$|x| = a$ (với $a > 0$) có **hai nghiệm** $x = a$, $x = -a$. Nếu $a < 0$ thì **vô nghiệm** – vì $|x|$ không thể âm.`,
      r`So sánh $\sqrt a$ với số $b$: so sánh **$a$ với $b^2$**. Ví dụ $\sqrt{18}$ và $4$: vì $18 > 16$ nên $\sqrt{18} > 4$.`,
      r`Làm tròn: nhìn **chữ số ngay sau hàng cần làm tròn**: từ 5 trở lên thì **tăng 1**, nhỏ hơn 5 thì **giữ nguyên**. Độ chính xác 500 → làm tròn đến hàng **nghìn**.`,
      r`Tính từng căn trước: $\sqrt{36} = 6$, $\sqrt{121} = 11$ rồi mới nhân, trừ. $(\sqrt a)^2 = a$; $\sqrt{\frac ab} = \frac{\sqrt a}{\sqrt b}$.`,
      r`$x^2 = a$ ($a > 0$) cho $x = \pm\sqrt a$. Đề hỏi $x > 0$ thì **loại nghiệm âm**. Dạng $(x - m)^2 = k^2$: giải $x - m = \pm k$.`,
      r`$|x - a| = b$ ⟶ hai nghiệm $a + b$ và $a - b$, **tổng luôn bằng $2a$**! $|x| < n$ có các số nguyên từ $-(n-1)$ đến $n-1$: tổng cộng **$2n - 1$** số.`,
      r`$|X| \ge 0$ nên $A = |x - a| + c \ge c$ → **GTNN là $c$** khi $x = a$. Tổng hai trị tuyệt đối $|x - a| + |x - b|$ nhỏ nhất bằng **khoảng cách $|a - b|$**.`
    ],
    /* ---------------- LỚP 8 ---------------- */
    "8|0": [
      r`Đơn thức = **một số, một biến, hoặc tích** của số và biến. Có **phép cộng, trừ** hoặc **biến ở mẫu** thì **không** phải đơn thức.`,
      r`Bậc của đơn thức = **tổng số mũ các biến** (hệ số không tính). Thu gọn trước rồi mới tìm hệ số, bậc.`,
      r`Đồng dạng = **cùng phần biến** (cùng biến, **cùng số mũ** từng biến), hệ số khác 0. $x^3y^4$ và $x^4y^3$ **không** đồng dạng.`,
      r`Cộng, trừ đơn thức đồng dạng: **cộng trừ hệ số, giữ nguyên phần biến**. Cộng hai đa thức: gom các hạng tử đồng dạng **cùng màu** với nhau.`,
      r`Bậc của đa thức = **bậc cao nhất** của các hạng tử **sau khi đã thu gọn** – cẩn thận các hạng tử triệt tiêu nhau!`,
      r`Thay số: số âm **luôn đặt trong ngoặc** $(-3)^2 = 9$. Tính luỹ thừa trước, nhân sau, cộng trừ cuối cùng.`,
      r`Đơn thức nhân đa thức: **nhân với từng hạng tử** rồi cộng lại – chú ý dấu: $2x \cdot (-5) = -10x$.`,
      r`Đa thức nhân đa thức: **mỗi hạng tử nhân với mọi hạng tử** (đủ $2 \times 2 = 4$ tích). Hệ số của $x$ trong $(ax + b)(cx + d)$ là **$ad + bc$**.`,
      r`Chia đa thức cho đơn thức: **chia từng hạng tử**, lấy hệ số chia hệ số, **số mũ trừ số mũ**.`,
      r`Tìm $x$: **khai triển hết** rồi thu gọn – các hạng tử $x^2$ thường **triệt tiêu**, chỉ còn phương trình bậc nhất. Giải xong thay lại kiểm tra.`
    ],
    "8|1": [
      r`$(a + b)^2 = a^2 + 2ab + b^2$. Hạng tử giữa là **gấp đôi tích** – lỗi hay gặp nhất là quên số 2!`,
      r`$(a - b)^2 = a^2 - 2ab + b^2$: chỉ hạng tử giữa mang **dấu trừ**, $b^2$ luôn **dương**.`,
      r`$a^2 - b^2 = (a - b)(a + b)$. Tính nhanh $77^2 - 63^2 = (77 - 63)(77 + 63)$ – không cần bình phương!`,
      r`$(a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3$: hệ số **1 – 3 – 3 – 1**. Với hiệu: dấu **đan xen + − + −**.`,
      r`$a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$ – ngoặc sau là "**bình phương thiếu**" (không có số 2). Mẹo: $x^3 + y^3 = (x + y)^3 - 3xy(x + y)$.`,
      r`Tính nhanh: $83^2 = (80 + 3)^2$, $103^2 = (100 + 3)^2$, $84 \cdot 76 = (80 + 4)(80 - 4) = 80^2 - 4^2$.`,
      r`Phân tích nhân tử: **đặt nhân tử chung trước**, rồi **nhận dạng hằng đẳng thức**. $(x + 5)^2 - 49 = (x + 5 - 7)(x + 5 + 7)$.`,
      r`Đưa về **tích bằng 0**: $A \cdot B = 0$ thì $A = 0$ hoặc $B = 0$. $x^2 - 4x + 4 = (x - 2)^2 = 0$ chỉ có **một** nghiệm.`,
      r`Thấy $x^2 + 6x + 9$ → viết ngay $(x + 3)^2$ rồi mới thay số. Biết $x + y$ và $xy$: **$x^2 + y^2 = (x + y)^2 - 2xy$**.`,
      r`GTNN/GTLN: **tách bình phương** $x^2 - 8x + 19 = (x - 4)^2 + 3 \ge 3$. Có hai biến thì tách **từng biến** thành bình phương riêng.`
    ],
    /* ---------------- LỚP 9 ---------------- */
    "9|0": [
      r`Phương trình bậc nhất hai ẩn: $ax + by = c$ – **mỗi ẩn chỉ có mũ 1**, không có tích $xy$, không có ẩn ở mẫu.`,
      r`Kiểm tra nghiệm: **thay $x$, $y$ vào** rồi xem hai vế có bằng nhau không. Thay đúng thứ tự: cặp $(x; y)$ thì số đầu là $x$.`,
      r`Nghiệm của hệ = **giao điểm** hai đường thẳng. Hệ số tỉ lệ $\frac{a}{a'} = \frac{b}{b'} \ne \frac{c}{c'}$ → hai đường song song → **vô nghiệm**.`,
      r`Hai phương trình có hệ số của $y$ **đối nhau** ($+y$ và $-y$) → **cộng vế với vế** là mất $y$ ngay.`,
      r`Có sẵn $y = \ldots$ → dùng **phương pháp thế**: thay biểu thức đó vào phương trình còn lại để được phương trình một ẩn.`,
      r`Phương pháp cộng: **nhân hai vế** để hệ số một ẩn bằng nhau hoặc đối nhau, rồi cộng/trừ. Giải xong **thử lại cả hai phương trình**.`,
      r`Tìm $m$ để cặp số là nghiệm: **thay cặp số vào phương trình**, được phương trình ẩn $m$ – giải là xong.`,
      r`Đường thẳng $y = ax + b$ đi qua hai điểm: **thay toạ độ từng điểm** → được hệ hai ẩn $a, b$, trừ vế với vế để khử $b$.`,
      r`Toán đố: **gọi ẩn rõ ràng kèm điều kiện** (số con, số người là số nguyên dương). Mỗi câu "tổng…", "hơn…" là **một phương trình**.`,
      r`Số có hai chữ số $\overline{xy} = 10x + y$, đổi chỗ là $10y + x$. Điều kiện: $1 \le x \le 9$, $0 \le y \le 9$. Đáp số phải **thoả cả hai dữ kiện**.`
    ],
    "9|1": [
      r`$ax + b = 0$ ($a \ne 0$) có nghiệm duy nhất $x = -\frac ba$. Chuyển vế **đổi dấu**, chia hai vế cho hệ số của $x$.`,
      r`Phương trình tích $A \cdot B = 0$ ⟺ $A = 0$ hoặc $B = 0$. Giải **từng nhân tử**, mỗi nhân tử cho một nghiệm.`,
      r`Điều kiện xác định: **mọi mẫu khác 0**. Mẫu $x - 4$ thì $x \ne 4$. Nghiệm trùng với giá trị bị loại thì **phải loại**.`,
      r`Phương trình chứa ẩn ở mẫu: **(1) ĐKXĐ → (2) quy đồng, khử mẫu → (3) giải → (4) đối chiếu ĐKXĐ**. Bỏ bước 4 là mất điểm!`,
      r`Nhân hai vế bất đẳng thức với **số âm** thì **đổi chiều**. Cộng cùng một số vào hai vế thì giữ nguyên chiều.`,
      r`Giải bất phương trình như phương trình, nhưng **chia cho số âm phải đổi chiều**. "Nghiệm nguyên nhỏ nhất" thì xem kĩ có dấu "=" hay không.`,
      r`Toán chuyển động: $s = v \cdot t$. Gọi ẩn là **quãng đường** hoặc **thời gian**, lập phương trình theo dữ kiện **chênh lệch thời gian**.`,
      r`Bài toán thực tế "không quá", "ít nhất" → **bất phương trình**. Đáp số là số sản phẩm/số km thì **lấy số nguyên** phù hợp.`,
      r`Thấy **nhân tử chung** ở hai vế (như $x - 3$) thì **chuyển vế rồi đặt nhân tử chung** – tuyệt đối **không chia** hai vế cho $x - 3$ (sẽ mất nghiệm).`,
      r`Hệ bất phương trình: giải **từng bất phương trình** rồi lấy **phần chung**; vẽ trục số để đếm số nguyên. Tìm $m$ khi biết nghiệm: **thay nghiệm vào**.`
    ],
    "9|2": [
      r`$\sqrt{A^2} = |A|$ – **luôn mở trị tuyệt đối**! Rồi xét $A$ âm hay dương: $5 - \sqrt{11} > 0$ vì $25 > 11$.`,
      r`$\sqrt{A}$ xác định khi **$A \ge 0$**; $\frac{1}{\sqrt A}$ xác định khi **$A > 0$** (căn ở mẫu thì không được bằng 0).`,
      r`$\sqrt a \cdot \sqrt b = \sqrt{ab}$ và $\frac{\sqrt a}{\sqrt b} = \sqrt{\frac ab}$: **gộp vào một căn** để ra số chính phương.`,
      r`Đưa thừa số ra ngoài: tách thành **(số chính phương) × (số còn lại)**: $\sqrt{384} = \sqrt{64 \cdot 6} = 8\sqrt6$. Ưu tiên số chính phương **lớn nhất**.`,
      r`Trục căn: $\frac{a}{\sqrt b} = \frac{a\sqrt b}{b}$; $\frac{1}{x - \sqrt y}$ thì **nhân liên hợp** $x + \sqrt y$ cả tử và mẫu.`,
      r`Rút gọn: **đưa mọi căn về cùng $\sqrt5$** (hoặc cùng một căn) rồi cộng trừ hệ số như đơn thức đồng dạng.`,
      r`$\sqrt[3]{a} = b \iff b^3 = a$ – căn bậc ba của **số âm là số âm**: $\sqrt[3]{-8} = -2$.`,
      r`$\sqrt{A} = B$ ($B \ge 0$) ⟺ $A = B^2$; $\sqrt[3]{A} = B$ ⟺ $A = B^3$. Giải xong **thay lại kiểm tra**.`,
      r`So sánh $a\sqrt b$ và $c\sqrt d$: **đưa hết vào trong căn** rồi so: $7\sqrt8 = \sqrt{392}$. Kẹp $\sqrt{70}$: $64 < 70 < 81$ nên $8 < \sqrt{70} < 9$.`,
      r`$\sqrt{m + 2\sqrt{n}}$: tìm hai số có **tổng $m$, tích $n$** để viết thành $(\sqrt a + \sqrt b)^2$. Ví dụ $11 + 2\sqrt{30} = (\sqrt6 + \sqrt5)^2$.`
    ],
    /* ---------------- LỚP 10 ---------------- */
    "10|0": [
      r`Mệnh đề = câu khẳng định **đúng hoặc sai** (chỉ một trong hai). Câu hỏi, câu cảm thán, câu cầu khiến **không phải** mệnh đề.`,
      r`"$\forall$" sai khi tìm được **một phản ví dụ**; "$\exists$" đúng khi tìm được **một ví dụ**. Nhớ: $\mathbb Z$ là số nguyên, $\mathbb N$ là số tự nhiên.`,
      r`Phủ định: **$\forall \leftrightarrow \exists$** và phủ định tính chất: $>$ thành $\le$, $<$ thành $\ge$, $=$ thành $\ne$. Phủ định của "$a < b$" là "$a \ge b$", không phải "$a > b$".`,
      r`Đếm phần tử: **liệt kê ra** rồi đếm, chú ý tập số ($\mathbb Z$ có số âm!). $x^2 < 28$ ⟹ $-5 \le x \le 5$ (vì $5^2 = 25 < 28 < 36$).`,
      r`Tập có $n$ phần tử có **$2^n$ tập con** (tính cả $\varnothing$ và chính nó). Kí hiệu: phần tử dùng $\in$, tập hợp dùng $\subset$.`,
      r`Giao, hợp các khoảng: **vẽ trục số**, gạch phần không lấy. Giao = phần **chung**, hợp = **gộp tất cả**. Đầu mút có ngoặc vuông là **lấy**, ngoặc tròn là **không lấy**.`,
      r`$A \setminus B$ = thuộc $A$ nhưng **không** thuộc $B$. $C_{\mathbb R}A = \mathbb R \setminus A$: đầu mút **đổi loại ngoặc** (vuông ↔ tròn).`,
      r`Biểu đồ Ven: $|A \cup B| = |A| + |B| - |A \cap B|$. Số bạn **không thích môn nào** = tổng số − $|A \cup B|$.`,
      r`Đếm số nguyên trong $[a; b]$: **$b - a + 1$**; đầu mút nào là ngoặc tròn thì **bớt 1**. Làm phép giao/hợp xong mới đếm.`,
      r`Tìm $m$ để $[m; m + k] \subset [a; b]$: điều kiện **$m \ge a$ và $m + k \le b$**. Để $A \cap B = \varnothing$: xét $A$ nằm hẳn **bên trái hoặc bên phải** $B$.`
    ],
    "10|1": [
      r`Bất phương trình bậc nhất hai ẩn: $ax + by < c$ (hoặc $>, \le, \ge$) – **không có $x^2$, $xy$**. Cặp $(x_0; y_0)$ là nghiệm khi **thay vào thấy đúng**.`,
      r`Miền nghiệm: **thay gốc $O(0; 0)$** vào (nếu bờ không qua $O$) – đúng thì miền chứa $O$, sai thì miền bên kia.`,
      r`Hệ bất phương trình bậc nhất hai ẩn: **mỗi bất phương trình đều là bậc nhất**. Điểm thuộc miền nghiệm của hệ khi thoả **tất cả** bất phương trình.`,
      r`Bờ là đường thẳng $ax + by = c$: dấu "$\le, \ge$" → bờ **nét liền** (lấy bờ); "$<, >$" → bờ **nét đứt** (bỏ bờ).`,
      r`Đếm điểm nguyên trong miền: liệt kê **theo từng giá trị $x$** (cột một), đếm số $y$ thoả mãn rồi cộng lại.`,
      r`GTLN, GTNN của $F = ax + by$ trên miền đa giác: **chỉ cần thử các đỉnh** – giá trị lớn nhất, nhỏ nhất đạt tại đỉnh.`,
      r`Toán thực tế: **gọi $x, y$** (số sản phẩm…, $x \ge 0, y \ge 0$), mỗi giới hạn về giờ máy, nguyên liệu là **một bất phương trình**.`,
      r`Diện tích miền tam giác với $O$ và hai giao điểm trên trục: $S = \frac12 \cdot OA \cdot OB$. Điểm $M(m; \ldots)$ thuộc miền → **thay vào bất phương trình**, giải theo $m$.`,
      r`Tìm đỉnh: giải hệ **hai đường bờ cắt nhau**. Lập bảng giá trị $F$ tại từng đỉnh rồi chọn – đừng quên đỉnh $O(0; 0)$ nếu có.`,
      r`Bài tối ưu: **(1) gọi ẩn → (2) lập hệ ràng buộc → (3) tìm các đỉnh → (4) tính $F$ tại đỉnh**. Nghiệm phải là số nguyên thì kiểm tra các điểm nguyên gần đỉnh.`
    ],
    "10|2": [
      r`Góc tù $\alpha$: $\sin\alpha > 0$, còn $\cos\alpha < 0$, $\tan\alpha < 0$. $\sin(180^\circ - \alpha) = \sin\alpha$, $\cos(180^\circ - \alpha) = -\cos\alpha$.`,
      r`$\sin^2\alpha + \cos^2\alpha = 1$. Góc tù thì lấy **$\cos\alpha$ âm**. Bộ số đẹp: $8 - 15 - 17$, $7 - 24 - 25$, $3 - 4 - 5$.`,
      r`Biết **hai cạnh và góc xen giữa** → định lí côsin: $a^2 = b^2 + c^2 - 2bc\cos A$. Với $60^\circ$: $2\cos 60^\circ = 1$.`,
      r`Biết **ba cạnh** tìm góc: $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$. Góc đối diện **cạnh lớn nhất** là góc lớn nhất; $a^2 > b^2 + c^2$ thì góc đó **tù**.`,
      r`Định lí sin: $\frac{a}{\sin A} = 2R$. Góc vuông thì **$R$ = nửa cạnh huyền**.`,
      r`Diện tích $S = \frac12 bc\sin A$. Với $30^\circ$: $\sin 30^\circ = \frac12$; với $60^\circ$: $\sin 60^\circ = \frac{\sqrt3}{2}$.`,
      r`Biết ba cạnh → **Hê-rông**: $S = \sqrt{p(p-a)(p-b)(p-c)}$, $p$ là nửa chu vi. Tam giác cân thì kẻ đường cao xuống đáy cho nhanh. $h_a = \frac{2S}{a}$.`,
      r`Bán kính nội tiếp $r = \frac Sp$, ngoại tiếp $R = \frac{abc}{4S}$. **Tính $S$ trước** bằng Hê-rông rồi mới tính $r$, $R$.`,
      r`Trung tuyến: $m_a^2 = \frac{b^2 + c^2}{2} - \frac{a^2}{4}$. Đảo lại: $b^2 + c^2 = 2m_a^2 + \frac{a^2}{2}$.`,
      r`Bài thực tế: **vẽ hình, đánh dấu góc, cạnh đã biết**; tìm tam giác biết "cạnh – góc – góc" thì dùng định lí sin, biết "cạnh – góc – cạnh" thì dùng định lí côsin.`
    ],
    "10|3": [
      r`Hai vectơ bằng nhau: **cùng hướng và cùng độ dài**. Trong hình bình hành $ABCD$: $\overrightarrow{AB} = \overrightarrow{DC}$ (đọc **cùng chiều**). Vectơ đối: **đảo đầu – cuối**.`,
      r`$n$ điểm phân biệt tạo **$n(n - 1)$** vectơ khác $\vec 0$ (có thứ tự đầu – cuối). Ngược hướng thì **vẫn cùng phương**.`,
      r`Tính độ dài tổng/hiệu: **đổi về một vectơ** trước rồi đo: $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$ (đường chéo), $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{CB}$.`,
      r`Quy tắc ba điểm: $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ (**nối đuôi**); hiệu: $\overrightarrow{OB} - \overrightarrow{OA} = \overrightarrow{AB}$ (**cùng gốc**: cuối trừ đầu).`,
      r`Quy tắc hình bình hành: $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$ – **hai cạnh chung gốc** cộng lại ra **đường chéo** chung gốc đó.`,
      r`Trung điểm $I$: $\overrightarrow{IA} + \overrightarrow{IB} = \vec 0$, $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}$. Trọng tâm $G$: $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec 0$.`,
      r`Toạ độ: $\overrightarrow{AB} = (x_B - x_A; y_B - y_A)$ – **cuối trừ đầu**. Cộng, nhân số thì làm **theo từng toạ độ**.`,
      r`Trung điểm: **trung bình cộng** $\left(\frac{x_A + x_B}{2}; \frac{y_A + y_B}{2}\right)$; trọng tâm: trung bình cộng **ba** điểm.`,
      r`$\vec u \cdot \vec v = x x' + y y'$; $\vec u \perp \vec v \iff x x' + y y' = 0$; $|\vec u| = \sqrt{x^2 + y^2}$.`,
      r`$ABCD$ là hình bình hành ⟺ $\overrightarrow{AB} = \overrightarrow{DC}$ (giải ra toạ độ $D$). Ba điểm thẳng hàng ⟺ $\overrightarrow{AB}$, $\overrightarrow{AC}$ **cùng phương** (toạ độ tỉ lệ).`
    ],
    /* ---------------- LỚP 11 ---------------- */
    "11|0": [
      r`Độ → radian: **nhân $\frac{\pi}{180}$**. Nhớ nhanh: $30^\circ = \frac\pi6$, $45^\circ = \frac\pi4$, $60^\circ = \frac\pi3$, $180^\circ = \pi$. Độ dài cung: **$l = R\alpha$** ($\alpha$ tính bằng **radian**).`,
      r`Radian → độ: **thay $\pi = 180^\circ$** rồi tính: $\frac{7\pi}{6} = \frac{7 \cdot 180^\circ}{6} = 210^\circ$.`,
      r`Dùng **đường tròn lượng giác**: $\cos$ là hoành độ, $\sin$ là tung độ. $\frac{3\pi}{4}$ nằm ở góc phần tư II → $\cos < 0$, $\sin > 0$.`,
      r`Dấu theo góc phần tư: **"Nhất cả, nhị sin, tam tan, tứ cos"** (dương). Cung liên quan: "**cos đối, sin bù, phụ chéo, hơn kém $\pi$ tan**".`,
      r`$\sin^2\alpha + \cos^2\alpha = 1$: tính cái còn lại rồi **chọn dấu theo góc phần tư**. $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$.`,
      r`Nhân đôi: $\sin 2\alpha = 2\sin\alpha\cos\alpha$; $\cos 2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1$. Thấy $\sin a\cos b + \cos a\sin b$ → **$\sin(a + b)$**.`,
      r`Chu kì: $y = \sin(ax + b)$, $\cos(ax + b)$ có $T = \frac{2\pi}{|a|}$; $y = \tan(ax + b)$ có $T = \frac{\pi}{|a|}$. Hàm $\sin$, $\tan$ **lẻ**; $\cos$ **chẵn**.`,
      r`$-1 \le \sin x \le 1$ ⟹ $y = a\sin x + b$ có GTLN **$|a| + b$**, GTNN **$-|a| + b$**. Thấy $\sin x\cos x$ thì đổi thành $\frac12\sin 2x$.`,
      r`$\sin x = \sin\alpha$ ⟺ $x = \alpha + k2\pi$ hoặc $x = \pi - \alpha + k2\pi$; $\cos x = \cos\alpha$ ⟺ $x = \pm\alpha + k2\pi$; $\tan x = \tan\alpha$ ⟺ $x = \alpha + k\pi$.`,
      r`Đếm nghiệm trên một đoạn: viết họ nghiệm rồi **cho $k$ chạy**, giải bất phương trình $a \le x \le b$ để tìm các $k$ nguyên. Vẽ đường tròn để kiểm tra.`
    ],
    "11|1": [
      r`Tính $u_n$: **thay $n$ bằng số thứ tự** vào công thức. Tìm số hạng tổng quát: nhìn **quy luật** giữa $n$ và $u_n$ (cách đều → dạng $an + b$).`,
      r`Dãy tăng ⟺ $u_{n+1} - u_n > 0$ với mọi $n$. Với $u_n = \frac kn$ ($k > 0$): $n$ càng lớn thì $u_n$ càng **nhỏ** → dãy **giảm**.`,
      r`Cấp số cộng: **$u_n = u_1 + (n - 1)d$**. Hỏi "số $28$ là số hạng thứ mấy" → giải $u_1 + (n - 1)d = 28$.`,
      r`Biết hai số hạng: $u_m - u_k = (m - k)d$ → ra $d$ ngay. Tính chất: $u_{k-1} + u_{k+1} = 2u_k$.`,
      r`Tổng cấp số cộng: **$S_n = \frac{(u_1 + u_n)n}{2}$** – nhớ tính **số số hạng $n$** trước: $n = \frac{u_n - u_1}{d} + 1$.`,
      r`Cấp số nhân: **$u_n = u_1 q^{n-1}$**. Biết $u_1, u_3$: $q^2 = \frac{u_3}{u_1}$ → $q$ có thể nhận **cả giá trị âm**.`,
      r`Tổng $n$ số hạng đầu cấp số nhân: **$S_n = u_1\frac{1 - q^n}{1 - q}$** ($q \ne 1$). $q$ âm thì luỹ thừa đổi dấu xen kẽ – cẩn thận!`,
      r`Ba số $a, b, c$ là cấp số cộng ⟺ **$a + c = 2b$**; là cấp số nhân ⟺ **$ac = b^2$**.`,
      r`Bài toán tăng **đều mỗi năm một lượng** → cấp số cộng; tăng **theo phần trăm** (lãi kép) → cấp số nhân.`,
      r`Câu khó: **gọi $u_1$ và $d$ (hoặc $q$)** rồi dịch mọi dữ kiện về hai ẩn đó → giải hệ. Kiểm tra lại bằng cách viết vài số hạng đầu.`
    ],
    "11|5": [
      r`Luỹ thừa số mũ hữu tỉ: **$a^{\frac mn} = \sqrt[n]{a^m}$** ($a > 0$). Tính $64^{\frac23}$: viết $64 = 4^3$ rồi **nhân số mũ**: $4^{3 \cdot \frac23} = 4^2$. Số mũ âm → **nghịch đảo**: $a^{-n} = \frac{1}{a^n}$.`,
      r`Nhân hai luỹ thừa cùng cơ số → **cộng** số mũ; chia → **trừ**; luỹ thừa của luỹ thừa → **nhân**. So sánh $a^x$ và $a^y$: cơ số **lớn hơn 1** thì số mũ lớn hơn → số lớn hơn; cơ số **nhỏ hơn 1** thì **ngược lại**.`,
      r`$\log_a b = \alpha$ nghĩa là **$a^\alpha = b$**: tự hỏi "$a$ mũ mấy thì bằng $b$?". Điều kiện: **cơ số $0 < a \ne 1$**, **biểu thức $b > 0$**. Nhớ: $a^{\log_a b} = b$.`,
      r`Ba "phép thần": $\log(mn) = \log m + \log n$, $\log\frac mn = \log m - \log n$, **$\log b^\alpha = \alpha\log b$**. Đổi cơ số: $\log_a b \cdot \log_b c = \log_a c$; $\log_{a^m} b = \frac1m \log_a b$.`,
      r`$y = a^x$ xác định trên $\mathbb R$, đồ thị qua **$(0; 1)$**; $y = \log_a x$ chỉ xác định với **$x > 0$**, đồ thị qua **$(1; 0)$**. Cả hai **đồng biến khi $a > 1$**, nghịch biến khi $0 < a < 1$.`,
      r`Phương trình mũ: **đưa hai vế về cùng cơ số** ($27 = 3^3$, $\frac19 = 3^{-2}$, $\sqrt2 = 2^{\frac12}$) rồi cho **số mũ bằng nhau**. Không đưa được thì **lấy lôgarit**: $a^x = b \Leftrightarrow x = \log_a b$.`,
      r`Phương trình lôgarit: **đặt điều kiện trước** (biểu thức trong log dương), rồi dùng $\log_a f = b \Leftrightarrow f = a^b$ hoặc gộp về một log. Giải xong **đối chiếu điều kiện để loại nghiệm**.`,
      r`Bất phương trình mũ, lôgarit: cơ số **lớn hơn 1 giữ chiều**, cơ số **nhỏ hơn 1 ĐỔI CHIỀU**. Bất phương trình lôgarit luôn **kết hợp điều kiện** trước khi đếm nghiệm nguyên.`,
      r`Thấy $4^x$ và $2^x$ (hoặc $9^x$ và $3^x$): **đặt $t = 2^x > 0$** → phương trình bậc hai ẩn $t$. Thấy $\log^2 x$ và $\log x$: đặt $t = \log x$. Giải ra $t$ xong **nhớ trả lại ẩn $x$** – đừng cộng nhầm các $t$!`,
      r`Lãi kép: **$T_n = A(1 + r)^n$**, hỏi "ít nhất bao nhiêu năm" → $n \ge \log_{1 + r}\frac{T}{A}$ rồi **làm tròn lên**. Câu điểm 10: nhóm về dạng **$f(u) = f(v)$** với $f$ đồng biến ⇒ $u = v$.`
    ],
    /* ---------------- LỚP 12 ---------------- */
    "12|0": [
      r`Đọc bảng biến thiên: mũi tên **đi lên** = đồng biến, **đi xuống** = nghịch biến. Đáp án là **khoảng của $x$** (hàng trên), không phải khoảng của $y$!`,
      r`Cực đại: chỗ mũi tên **lên rồi xuống**; cực tiểu: **xuống rồi lên**. "Giá trị cực đại" là $y$, "điểm cực đại" là $x$ – đọc kĩ đề hỏi cái nào.`,
      r`Số điểm cực trị = số nghiệm mà **$f'$ đổi dấu** = nghiệm **bội lẻ**. Nghiệm bội chẵn ($x^2$) **không** phải cực trị.`,
      r`Tìm khoảng đơn điệu: **(1) tính $y'$ → (2) giải $y' = 0$ → (3) xét dấu**. Bậc ba có hai nghiệm: $y'$ cùng dấu $a$ ở **ngoài hai nghiệm**, trái dấu **ở giữa**.`,
      r`Giá trị cực đại: giải $y' = 0$, chọn nghiệm mà $y'$ đổi dấu **từ + sang −**, rồi **thay vào $y$** (không phải $y'$).`,
      r`GTLN, GTNN trên đoạn $[a; b]$: tính $f$ tại **hai đầu mút** và tại các nghiệm của $f' = 0$ **nằm trong đoạn** – so sánh các giá trị đó.`,
      r`$y = \frac{ax + b}{cx + d}$: tiệm cận đứng $x = -\frac dc$ (**mẫu = 0**), tiệm cận ngang $y = \frac ac$ (**tỉ số hệ số của $x$**).`,
      r`Số nghiệm của $f(x) = m$ = số giao điểm của đồ thị với **đường ngang $y = m$** – kẻ đường ngang lên bảng biến thiên rồi đếm.`,
      r`Đồng biến trên $\mathbb R$ ⟺ **$y' \ge 0$ với mọi $x$** ⟺ (với $y'$ bậc hai, $a > 0$) **$\Delta' \le 0$**. Hàm $\frac{ax + b}{cx + d}$ đồng biến ⟺ **$ad - bc > 0$**.`,
      r`Bài tối ưu: **(1) gọi ẩn $x$ kèm điều kiện → (2) lập hàm $V(x)$ hoặc $S(x)$ → (3) đạo hàm, lập bảng biến thiên → (4) kết luận**. Hộp cắt góc: $V = x(a - 2x)^2$.`
    ],
    "12|1": [
      r`Hình chiếu lên **mặt phẳng toạ độ**: chỉ cho **một** toạ độ bằng 0 (lên $(Oxy)$ thì $z = 0$). Lên **trục**: chỉ **giữ một** toạ độ (lên $Oy$ còn $(0; y; 0)$). Hình hộp: ba cạnh chung gốc cộng lại = **đường chéo** từ gốc đó.`,
      r`$\overrightarrow{AB} = (x_B - x_A; y_B - y_A; z_B - z_A)$ – **cuối trừ đầu**. Biết $A$ và $\overrightarrow{AB}$ thì $B = A + \overrightarrow{AB}$. $\vec u = a\vec i + b\vec j + c\vec k \Leftrightarrow \vec u = (a; b; c)$; $\overrightarrow{BA}$ đổi dấu cả ba toạ độ.`,
      r`Cộng, trừ, nhân số: làm **theo từng toạ độ** (nhân số trước, cộng sau). Cùng phương: tìm $k$ từ **một** toạ độ, rồi **thử cả ba**. Chung gốc → hình bình hành/hình hộp; nối tiếp → quy tắc ba điểm.`,
      r`Trung điểm: **cộng 2 điểm rồi chia 2**; trọng tâm tam giác: **cộng 3 đỉnh rồi chia 3** – làm riêng cho $x$, $y$, $z$.`,
      r`$\vec a \cdot \vec b = a_1b_1 + a_2b_2 + a_3b_3$ – kết quả là **một số**. Bằng 0 ⟺ **vuông góc**. Số âm nhớ đặt trong ngoặc khi nhân.`,
      r`$|\vec u| = \sqrt{x^2 + y^2 + z^2}$; $AB = |\overrightarrow{AB}|$. Bộ số đẹp: $(1; 2; 2) \to 3$, $(2; 3; 6) \to 7$, $(1; 4; 8) \to 9$. Tìm $m$ theo độ dài: **bình phương hai vế** rồi chọn nghiệm đúng điều kiện.`,
      r`$\cos(\vec u, \vec v) = \frac{\vec u \cdot \vec v}{|\vec u| \cdot |\vec v|}$ – **giữ dấu** (góc giữa hai vectơ có thể tù: côsin âm). Tìm $m$ để vuông góc: cho **tích vô hướng = 0**.`,
      r`Tích có hướng: $[\vec u, \vec v] = (u_2v_3 - u_3v_2;\ u_3v_1 - u_1v_3;\ u_1v_2 - u_2v_1)$, $S_{ABC} = \frac12\left|[\overrightarrow{AB}, \overrightarrow{AC}]\right|$. Công $A = \vec F \cdot \vec d$; hợp lực $\vec F_1 + \vec F_2$ rồi lấy **độ dài**.`,
      r`Hình bình hành $ABCD$: $\overrightarrow{AD} = \overrightarrow{BC}$ ⟹ **$D = A + C - B$**. $\overrightarrow{AM} = k\overrightarrow{AB}$ ⟹ $M = A + k\overrightarrow{AB}$. Hình hộp: $C' = B + D + A' - 2A$.`,
      r`Thẳng hàng: $\overrightarrow{AC} = t\overrightarrow{AB}$ – tìm $t$ từ **toạ độ đã biết**. $M$ trên đoạn $AB$, $MA = kMB$: $\overrightarrow{AM} = \frac{k}{k + 1}\overrightarrow{AB}$. Chuyển động: $P = P_0 + t\vec v$, rồi tính khoảng cách.`
    ],
    "12|4": [
      r`$(P): ax + by + cz + d = 0$ có VTPT $\vec n = (a; b; c)$ – **không lấy $d$**; mọi $k\vec n$ $(k \ne 0)$ cũng là VTPT. Điểm thuộc $(P)$: **thay vào vế trái thấy bằng 0**.`,
      r`Qua $M(x_0; y_0; z_0)$, VTPT $(a; b; c)$: $a(x - x_0) + b(y - y_0) + c(z - z_0) = 0$. Cắt ba trục tại $a, b, c$: **$\frac xa + \frac yb + \frac zc = 1$**. Song song $(Oxy)$: **$z = z_0$**; song song $(Q)$: **giữ nguyên $a, b, c$**, thay điểm tìm $d$.`,
      r`$d(M, (P)) = \frac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}$ (**có trị tuyệt đối**). Đến $(Oxy)$ là $|z_0|$. Hai mặt song song: $\frac{|d_1 - d_2|}{\sqrt{a^2 + b^2 + c^2}}$. Ẩn $m$ trong trị tuyệt đối → **hai giá trị**.`,
      r`Hai mặt phẳng **vuông góc** ⟺ $\vec n_1 \cdot \vec n_2 = 0$. **Song song**: $a, b, c$ tỉ lệ cùng $k$ nhưng $d$ không; **trùng**: cả $d$ cũng tỉ lệ; VTPT không cùng phương thì **cắt nhau**.`,
      r`Phương trình tham số: **hệ số của $t$** là VTCP, số hạng tự do là điểm đi qua. Chính tắc: **mẫu số** là VTCP. Qua hai điểm $A, B$: VTCP $\overrightarrow{AB}$.`,
      r`$(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$: tâm **đổi dấu số trong ngoặc**, vế phải là $R^2$. Khai triển: tâm $= $ hệ số của $x, y, z$ **chia $-2$**, $R = \sqrt{a^2 + b^2 + c^2 - d}$. Qua $A$: $R^2 = IA^2$.`,
      r`Tiếp xúc: **$R = d(I, (P))$**. Đường kính $AB$: $R = \frac{AB}{2}$. Cắt theo đường tròn: **$r = \sqrt{R^2 - d^2}$**. Tìm $m$ để là mặt cầu bán kính $R$: $R^2 = a^2 + b^2 + c^2 - m$.`,
      r`Góc hai mặt phẳng, hai đường thẳng: **côsin** với **trị tuyệt đối** (không có góc tù). Góc đường thẳng – mặt phẳng: **SIN**: $\sin = \frac{|\vec u \cdot \vec n|}{|\vec u||\vec n|}$. Đường thẳng ⊥ mặt phẳng ⟺ $\vec u$ **cùng phương** $\vec n$.`,
      r`Giao điểm: thay $x, y, z$ theo $t$ vào mặt phẳng → tìm $t$. Hình chiếu $H$ của $M$ lên $(P)$: đường thẳng qua $M$ có VTCP $\vec n$; đối xứng: **$M' = 2H - M$**. Hai đường thẳng: VTCP cùng phương → song song/trùng; không cùng phương → xét $[\vec u, \vec u'] \cdot \overrightarrow{MM'}$.`,
      r`Bài thực tế: **dịch chữ thành toạ độ** – "khoảng cách ngắn nhất tới tấm kính" là $d(O, (P))$; "phủ sóng" là $IM \le R$; "mái nhà và mặt đất" là góc giữa $(P)$ và $(Oxy)$; "đoạn bay trong vùng radar" là **dây cung** của mặt cầu.`
    ],
    /* ---------------- THÍ LUYỆN GIỚI (HSG) ---------------- */
    "hsg|0": [
      r`Chữ số tận cùng: tìm **chu kì** của chữ số tận cùng của $a^n$ (thường chu kì 4). Lấy số mũ **chia 4 lấy dư** rồi tra chu kì.`,
      r`Số dư của $a^n$ khi chia $m$: tìm số mũ $k$ nhỏ nhất để $a^k \equiv 1 \pmod m$, rồi tách $a^n = (a^k)^q \cdot a^r$.`,
      r`$n = p^a q^b r^c$ có **$(a+1)(b+1)(c+1)$ ước**; tổng các ước = $\frac{p^{a+1} - 1}{p - 1} \cdot \frac{q^{b+1} - 1}{q - 1} \cdots$`,
      r`ƯCLN số lớn: **thuật toán Euclid** – chia lấy dư liên tiếp $\text{ƯCLN}(a, b) = \text{ƯCLN}(b, a \bmod b)$. Biết ƯCLN $d$: đặt $a = dm$, $b = dn$ với $(m, n) = 1$.`,
      r`$n^2 + k = m^2$ ⟹ **$(m - n)(m + n) = k$** – phân tích $k$ thành tích hai thừa số **cùng tính chẵn lẻ**.`,
      r`Đếm số chia hết cho $a$ hoặc $b$: **$\left[\frac Na\right] + \left[\frac Nb\right] - \left[\frac N{ab}\right]$** (bao hàm – loại trừ, $a, b$ nguyên tố cùng nhau).`,
      r`$xy + x + y = k$ ⟹ **$(x + 1)(y + 1) = k + 1$**. Phương trình $ax + by = c$: rút một ẩn, xét **điều kiện chia hết** để ra nghiệm nguyên.`,
      r`$n^2 + n = n(n + 1)$ là tích hai số liên tiếp → **luôn chẵn**. Số dư khi chia cho 9 = số dư của **tổng các chữ số** khi chia cho 9.`,
      r`Số chữ số 0 tận cùng của $n!$ = $\left[\frac n5\right] + \left[\frac n{25}\right] + \left[\frac n{125}\right] + \ldots$ (công thức **Legendre**, đếm thừa số 5).`,
      r`"Chia $a$ dư $a - 1$, chia $b$ dư $b - 1$" ⟹ **số + 1** chia hết cho cả $a$ và $b$ → số $= \text{BCNN} - 1$. Trường hợp khác: liệt kê dãy số thoả điều kiện thứ nhất rồi thử.`
    ],
    "hsg|1": [
      r`Vi-ét: $x_1 + x_2 = -\frac ba$, $x_1x_2 = \frac ca$. Biến đổi: **$x_1^2 + x_2^2 = S^2 - 2P$**, $x_1^3 + x_2^3 = S^3 - 3PS$.`,
      r`Cô-si: $a + b \ge 2\sqrt{ab}$ ($a, b > 0$). $4x + \frac{324}{x} \ge 2\sqrt{4 \cdot 324}$, dấu "=" khi **hai số hạng bằng nhau**. Tổng không đổi thì tích lớn nhất khi **hai số bằng nhau**.`,
      r`Biết $x + y$ và $xy$: mọi biểu thức **đối xứng** đều tính được. $x + \frac1x = a$ ⟹ $x^2 + \frac1{x^2} = a^2 - 2$.`,
      r`**Chọn không thứ tự** → tổ hợp $C_n^k$; **xếp có thứ tự** → chỉnh hợp/hoán vị. Hai bạn đứng cạnh nhau: **buộc thành một khối**, nhân thêm $2!$.`,
      r`Lập số có chữ số 0: **xét chữ số đầu khác 0**; số chẵn: **tách trường hợp** chữ số cuối là 0 và khác 0.`,
      r`Hệ số $x^k$ trong $(x + a)^n$: số hạng tổng quát **$C_n^i x^{n-i} a^i$**, cho $n - i = k$. $\sum C_n^k = 2^n$.`,
      r`$x_1 + \ldots + x_k = n$ nghiệm nguyên **dương**: $C_{n-1}^{k-1}$; nghiệm nguyên **không âm**: $C_{n+k-1}^{k-1}$ (**chia kẹo Euler**).`,
      r`Phương trình hàm $f(x) - 2f(1 - x) = \ldots$: **thay $x$ bởi $1 - x$** để được phương trình thứ hai → giải hệ hai ẩn $f(x)$, $f(1 - x)$.`,
      r`Tổng sai phân: $\frac1{k(k+1)} = \frac1k - \frac1{k+1}$ (**triệt tiêu dây chuyền**); $k \cdot k! = (k + 1)! - k!$.`,
      r`Nguyên lí Dirichlet: muốn chắc chắn có $m$ áo cùng màu trong $n$ màu → lấy **$n(m - 1) + 1$**. Số đường chéo đa giác $n$ cạnh: **$\frac{n(n - 3)}{2}$**.`
    ],
    /* ---------------- HỖN ĐỘN GIỚI (ĐGNL) ---------------- */
    "dgnl|0": [
      r`Giảm $a\%$ rồi tăng $b\%$: giá mới $= $ giá cũ $\times (1 - a\%)(1 + b\%)$ – **không** được cộng trừ phần trăm trực tiếp. Tăng bao nhiêu % = $\frac{\text{mới} - \text{cũ}}{\text{cũ}}$.`,
      r`Lãi kép: **$T = A(1 + r)^n$**; lãi đơn: **$T = A(1 + nr)$**. Đọc kĩ đề hỏi **tổng tiền** hay **tiền lãi**.`,
      r`Ngược chiều gặp nhau: $t = \frac{S}{v_1 + v_2}$. Xuôi dòng $v + v_n$, ngược dòng $v - v_n$.`,
      r`Bài vòi nước, năng suất: trong 1 giờ làm được **$\frac1a$** công việc → cùng làm: $\frac1a + \frac1b$. Số người tỉ lệ **nghịch** với số ngày.`,
      r`Điểm trung bình: **tổng điểm = trung bình × số bài**. Tính tổng cũ, cộng bài mới rồi chia lại.`,
      r`Trung vị: **sắp xếp tăng dần** trước! $n$ lẻ: số ở giữa; $n$ chẵn: **trung bình hai số ở giữa**.`,
      r`Xác suất cổ điển: $P = \frac{n(A)}{n(\Omega)}$. Lấy 2 bi không thứ tự: $n(\Omega) = C_n^2$. Hai xúc xắc: $n(\Omega) = 36$ – liệt kê các cặp.`,
      r`Dãy số: xét **hiệu hai số liên tiếp** (hiệu tăng đều?) hoặc **thương** (nhân cùng một số?). $6, 10, 15, 21, 28$: hiệu là $4, 5, 6, 7$.`,
      r`Pha trộn dung dịch: **lượng chất tan được bảo toàn**: $m_1c_1 + m_2c_2 = (m_1 + m_2)c$. Thêm nước: chất tan không đổi, chỉ khối lượng dung dịch tăng.`,
      r`Chu vi không đổi, hình chữ nhật diện tích lớn nhất là **hình vuông**. Rào sát bờ sông (3 cạnh): chiều song song với sông **gấp đôi** chiều kia.`
    ],
    "dgnl|1": [
      r`$\log_a a^n = n$: **đưa về cùng cơ số** ($3125 = 5^5$). $\log_a b + \log_a c = \log_a(bc)$, $\log_a b - \log_a c = \log_a\frac bc$.`,
      r`$a^{f(x)} = a^n$ ⟹ $f(x) = n$. Dạng $9^x - k\cdot 3^x + m = 0$: **đặt $t = 3^x > 0$**, theo Vi-ét $t_1t_2 = m$ ⟹ $3^{x_1 + x_2} = m$.`,
      r`Đạo hàm: $(x^n)' = nx^{n-1}$. Vận tốc **$v(t) = s'(t)$**, gia tốc $a(t) = v'(t)$.`,
      r`Cực trị bậc ba: giải $y' = 0$, chọn nghiệm làm $y'$ đổi dấu **+ sang −** cho cực đại. Parabol $ax^2 + bx + c$ ($a > 0$): GTNN tại **$x = -\frac{b}{2a}$**.`,
      r`GTLN trên đoạn: so sánh **giá trị ở hai đầu mút** và tại **nghiệm của $f' = 0$ trong đoạn**.`,
      r`$\int_a^b f(x)\,dx = F(b) - F(a)$. Diện tích hình phẳng giữa đồ thị và trục hoành: $S = \int_a^b |f(x)|\,dx$.`,
      r`Hai biến cố **độc lập**: $P(AB) = P(A)P(B)$. "Ít nhất một" thì tính **biến cố đối**: $1 - P(\text{không ai trúng})$. $P(A \cup B) = P(A) + P(B) - P(AB)$.`,
      r`$V_{\text{chóp}} = \frac13 Sh$; $V_{\text{lăng trụ}} = Sh$. Lập phương cạnh $a$ có đường chéo **$a\sqrt3$**.`,
      r`Tăng trưởng: $N = N_0 \cdot 2^{t/T}$ (gấp đôi sau mỗi $T$); bán rã: $m = m_0 \cdot \left(\frac12\right)^{t/T}$.`,
      r`Bài tối ưu: **lập hàm một biến** (thể tích, lợi nhuận) → đạo hàm → bảng biến thiên. Lợi nhuận = (giá − vốn) × số lượng bán.`
    ]
    ,
    "dgnl|2": [
      r`Hợp hai tập: **$n(A \cup B) = n(A) + n(B) - n(A \cap B)$**. Giao khoảng: vẽ trục số, đầu mút ngoặc vuông lấy, ngoặc tròn không lấy.`,
      r`CSC: $u_q - u_p = (q - p)d$, $S_n = \frac{n(u_1 + u_n)}{2}$. CSN: $u_n = u_1q^{n-1}$ – **số mũ là $n - 1$**.`,
      r`Mũ, lôgarit: **đưa về cùng cơ số**; với lôgarit **đặt điều kiện trước**, giải xong đối chiếu.`,
      r`Hệ số góc tiếp tuyến $= f'(x_0)$. Hàm hợp $(u^n)' = nu^{n-1}\cdot u'$ – đừng quên **nhân $u'$**.`,
      r`Bậc ba đồng biến trên $\mathbb R$: **$\Delta'_{y'} \le 0$**. GTLN trên đoạn: so sánh hai đầu mút với điểm $f' = 0$.`,
      r`Diện tích: tìm giao điểm làm cận, lấy **hàm trên trừ hàm dưới**. Thể tích quay quanh $Ox$: $\pi\int f^2$.`,
      r`Có thứ tự thì $A_n^k$, không thứ tự thì $C_n^k$. **Đứng cạnh nhau: buộc thành 1 khối** rồi nhân 2.`,
      r`$d(M, (P)) = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}}$. Mặt cầu dạng khai triển: tâm = hệ số bậc nhất chia $-2$.`,
      r`Trung vị: **sắp xếp trước**. Phương sai: trung bình cộng bình phương độ lệch so với $\overline x$.`,
      r`Tối ưu: **lập hàm một biến** → đạo hàm → bảng biến thiên. $f(x) = m$ có 3 nghiệm khi $y_{CT} < m < y_{CĐ}$.`
    ],
    "dgnl|3": [
      r`Hệ số góc $a = \frac{y_B - y_A}{x_B - x_A}$. Đỉnh parabol: **$x = -\frac{b}{2a}$**.`,
      r`Tam thức $a > 0$: **âm giữa hai nghiệm**. Hệ phương trình: rút một ẩn rồi thế.`,
      r`$\cos 2\alpha = 1 - 2\sin^2\alpha$; $1 + \tan^2\alpha = \frac{1}{\cos^2\alpha}$. Cos đối – sin bù – phụ chéo.`,
      r`$\vec u \perp \vec v \iff xx' + yy' = 0$. Độ dài vectơ tổng: **cộng toạ độ trước** rồi mới tính độ dài.`,
      r`Chức vụ khác nhau thì **chỉnh hợp**. Lập số chẵn có chữ số 0: **tách trường hợp tận cùng 0**.`,
      r`Gieo 2 xúc xắc: 36 kết quả. Hai biến cố độc lập: **nhân xác suất**.`,
      r`✍️ Tự luận: $\sqrt A = B$ cần **$B \ge 0$** rồi bình phương. Làm lại đầy đủ ra vở, điền đáp số vào game.`,
      r`✍️ Lập phương trình: chọn ẩn + điều kiện, **đối chiếu nghiệm**. Tam giác vuông: $AH^2 = HB \cdot HC$.`,
      r`✍️ Viète: $x_1^2 + x_2^2 = S^2 - 2P$ – **luôn kiểm tra $\Delta \ge 0$**. Tiếp xúc: $\Delta = 0$.`,
      r`✍️ VDC: **AM-GM** $ab \le \frac{(a + b)^2}{4}$, dấu bằng khi $a = b$. Hộp từ tấm vuông cạnh $a$: cắt góc $\frac a6$.`
    ]
  };
})();

/* web bản 95 – bí kíp các bí cảnh mới */
Object.assign(window.VG_BIKIP = window.VG_BIKIP || {}, {"6|2": ["Số nguyên âm có dấu **“−”** đằng trước: nhiệt độ **dưới** $0^{\\circ}\\text{C}$, độ cao **dưới** mực nước biển, **lỗ**, **nợ**, năm **trước** Công nguyên đều viết bằng số âm. Số $0$ không âm cũng không dương.", "Trên trục số: **bên trái nhỏ hơn**. Số âm $< 0 <$ số dương. Hai số âm: số nào có phần số tự nhiên **lớn hơn thì nhỏ hơn** ($-9 < -2$). Đếm số nguyên từ $p$ đến $q$: **$q - p + 1$**, nhớ đếm cả số $0$.", "Cộng hai số âm: cộng phần số tự nhiên rồi **thêm dấu “−”**. Khác dấu: lấy **lớn trừ nhỏ**, dấu theo số có phần số tự nhiên **lớn hơn**. Trừ: $a - b = a + (-b)$. Nhân: **cùng dấu ra dương, khác dấu ra âm**.", "Bỏ ngoặc có dấu **“−”** đằng trước: đổi dấu **tất cả** các số hạng trong ngoặc, không chỉ số hạng đầu. Gom các số hạng dương với nhau, các số hạng âm với nhau rồi mới cộng.", "Tính hợp lí: ghép **số đối** ($-37 + 37 = 0$), ghép thành **tròn chục, tròn trăm**; có thừa số chung thì dùng $a \\cdot b + a \\cdot c = a \\cdot (b + c)$. Tìm x: đi ngược từ ngoài vào trong, làm xong **thay lại để thử**.", "Tích nhiều thừa số: đếm số thừa số âm – **chẵn thì dương, lẻ thì âm**, có thừa số **0** thì tích bằng $0$. Ước của $-n$ cũng là ước của $n$; mỗi ước dương $d$ cho thêm ước âm $-d$ nên **số ước nguyên gấp đôi số ước dương**.", "Bài thực tế: tăng, lên, nổi lên, lãi, thu → **cộng**; giảm, xuống, lặn xuống, lỗ, chi → **trừ**. Khoảng cách hai điểm $a < b$ trên trục số là **$b - a$**; chênh lệch độ cao, nhiệt độ cũng tính như vậy.", "Dãy xen kẽ dấu $1 - 2 + 3 - 4 + \\dots$: **ghép cặp**, mỗi cặp bằng $-1$; nhớ xem có **số hạng lẻ** ở cuối không. Tổng các số nguyên từ $-a$ đến $a$ bằng $0$ – chỉ cần cộng phần **thừa ra**.", "$n + a$ chia hết cho $n + b$: viết $n + a = (n + b) + (a - b)$, nên $n + b$ là **ước của $a - b$** – nhớ lấy **cả ước âm**. Tích bằng $0$ thì **một thừa số bằng 0**; tích âm thì hai thừa số **trái dấu**.", "VDC: đưa về **tích** $(x + p)(y + q) = M$ rồi xét ước của $M$; dùng **tổng các ước nguyên bằng 0**; $m \\cdot m \\ge 0$ để tìm giá trị nhỏ nhất/lớn nhất; tìm **quy luật chu kì**, ghép cặp; luôn xét **đủ các trường hợp dấu**."], "7|2": ["Hai góc **đối đỉnh** thì **bằng nhau**; hai góc **kề bù** thì **cộng lại bằng $180^\\circ$**. Nhìn hình: chữ X đối diện nhau là đối đỉnh, nằm cạnh nhau trên một đường thẳng là kề bù.", "Tia $Ot$ là tia phân giác của $\\widehat{xOy}$ thì $\\widehat{xOt} = \\widehat{tOy} = \\dfrac{1}{2}\\widehat{xOy}$. Biết nửa thì **nhân đôi**, biết cả thì **chia đôi** – đừng làm ngược!", "Nhận dạng cặp góc: **so le trong** là chữ **Z** (nằm giữa hai đường thẳng, khác phía cát tuyến); **đồng vị** là chữ **F** (cùng vị trí ở hai giao điểm). Đánh số 1–4 ngược chiều kim đồng hồ để khỏi nhầm.", "Hai góc kề bù có tỉ số $m : n$: mỗi phần bằng $180^\\circ : (m + n)$. Biết hiệu $d$: góc lớn $= (180^\\circ + d) : 2$. Góc cho bởi biểu thức chứa $x$: **lập đẳng thức** rồi giải.", "Có $a \\mathbin{//} b$: **8 góc chỉ có 2 số đo** – các góc số lẻ bằng $\\widehat{A_1}$, các góc số chẵn bằng $180^\\circ - \\widehat{A_1}$. Muốn **chứng minh** $a \\mathbin{//} b$ thì chỉ ra một cặp so le trong (hoặc đồng vị) **bằng nhau**.", "$a \\perp c$, $b \\perp c$ thì $a \\mathbin{//} b$; $a \\mathbin{//} b$, $c \\perp a$ thì $c \\perp b$. Định lí viết dạng **“Nếu … thì …”**: sau “Nếu” là **GT**, sau “thì” là **KL**.", "Góc **gãy** giữa hai đường thẳng song song: qua đỉnh gãy kẻ **tia song song** với hai đường thẳng. Đỉnh nằm giữa: $\\widehat{AOB} = \\widehat{A} + \\widehat{B}$; đỉnh nằm ngoài: $\\widehat{AOB} = $ **hiệu** hai góc.", "Tia phân giác **cắt** đường thẳng song song thì sinh ra **hai góc bằng nhau** (so le trong + phân giác). Hai tia phân giác của hai góc **trong cùng phía** luôn **vuông góc**; của hai góc **kề bù** cũng vuông góc.", "Hai góc có cạnh tương ứng song song: **cùng hướng cả hai cặp** (hoặc ngược hướng cả hai) thì **bằng nhau**; **một cặp ngược hướng** thì **bù nhau**. Đường gấp khúc: tổng góc mở trái = tổng góc mở phải.", "Bài khó: **đặt ẩn** cho một góc ($t = \\widehat{A_1}$), biểu diễn mọi góc qua $t$ rồi lập đẳng thức. Đếm: $n$ đường thẳng đồng quy có $2n(n-1)$ góc và $n(n-1)$ cặp đối đỉnh; chứng minh: **mỗi bước dùng kết quả bước trước**."], "8|2": ["Tổng bốn góc của **mọi tứ giác** là $360^\\circ$ (của tam giác mới là $180^\\circ$). Biết ba góc thì góc còn lại $= 360^\\circ -$ tổng ba góc. Góc ngoài và góc trong cùng đỉnh **kề bù**.", "Đọc tên tứ giác theo **vòng quanh**: $ABCD$ có cạnh $AB, BC, CD, DA$; hai đường chéo $AC, BD$ nối **hai đỉnh đối**. Biết tổng hay hiệu hai góc thì thay **cả cụm** vào tổng $360^\\circ$.", "Hình thang $AB \\parallel CD$: hai góc kề **một cạnh bên** bù nhau ($\\widehat{A} + \\widehat{D} = 180^\\circ$). Hình thang **cân**: hai góc kề **một đáy** bằng nhau, hai cạnh bên bằng nhau, hai đường chéo bằng nhau.", "Hình bình hành: **cạnh đối bằng nhau, góc đối bằng nhau, hai góc kề bù nhau**, đường chéo cắt nhau tại **trung điểm mỗi đường** (nhưng nói chung **không** bằng nhau, **không** vuông góc).", "Hình chữ nhật: đường chéo **bằng nhau** và cắt nhau tại trung điểm nên $OA = OB = OC = OD$. Tam giác vuông: **trung tuyến ứng với cạnh huyền** $= \\dfrac{1}{2}$ cạnh huyền – nhớ ngay hai tam giác cân!", "Hình thoi: đường chéo **vuông góc** và là **phân giác** các góc; diện tích $S = \\dfrac{d_1 d_2}{2}$. Hình vuông = chữ nhật + thoi: góc giữa đường chéo và cạnh là $45^\\circ$.", "Gặp **tia phân giác + song song** thì tìm ngay **tam giác cân** (so le trong). Gặp $AB = 2AD$ trong hình bình hành thì lấy **trung điểm** để có các tam giác cân.", "Muốn tính độ dài trong hình thang cân: kẻ **hai đường cao** từ hai đỉnh đáy nhỏ – hai đoạn hai bên bằng **(đáy lớn − đáy nhỏ) : 2**; hoặc kẻ **đường song song với cạnh bên** để tạo hình bình hành.", "Sắp xếp lập luận: đi đúng chuỗi **giả thiết → tứ giác đặc biệt (dấu hiệu) → tính chất → kết luận**. Chứng minh trung điểm, thẳng hàng: tìm **hình bình hành** nhận hai đoạn làm **hai đường chéo**.", "Bài khó: **dựng thêm điểm** (trung điểm, điểm đối xứng, \"xoay\" tam giác ra ngoài hình vuông), dùng **diện tích tính hai cách**, hoặc **đếm theo nhóm** (chọn 2 đường mỗi phương). Kiểm tra lại bằng một trường hợp đặc biệt."], "9|3": ["Gặp tỉ số lượng giác, **tìm cạnh huyền trước** (đối diện góc vuông), rồi tới cạnh kề (đi qua đỉnh góc). Mẹo: **Sin đi học, Cos không hư, Tan đoàn kết, Cot kết đoàn**.", "Biết cạnh huyền và góc: cạnh góc vuông = huyền × **sin góc đối** (hay × **cos góc kề**). Biết cạnh góc vuông, cần cạnh huyền thì **chia** cho sin/cos. Máy tính phải để chế độ **độ (D)**.", "Bài thực tế: **vẽ hình, đặt tên, đánh dấu góc vuông** rồi tự hỏi: đề cho cạnh nào, cần cạnh nào – đối/kề thì dùng **tan**, có cạnh huyền thì dùng **sin, cos**.", "Đổi côsin thành sin của góc phụ: $\\cos\\alpha = \\sin(90^\\circ - \\alpha)$. Biết một tỉ số, dựng tam giác vuông có hai cạnh theo tỉ số đó rồi dùng **Pythagore** tìm cạnh thứ ba.", "Có đường cao $AH$ thì có **ba tam giác vuông**; nhớ $\\widehat{HAC} = \\widehat B$ (cùng phụ góc $C$). Chọn tam giác nhỏ chứa cả cạnh đã biết lẫn cạnh cần tìm.", "Biểu thức dạng $\\dfrac{m\\sin + n\\cos}{p\\sin + q\\cos}$: **chia cả tử và mẫu cho** $\\cos\\alpha$ để chỉ còn $\\tan\\alpha$. Gặp $\\sin^2$, $\\cos^2$ thì nghĩ ngay $\\sin^2\\alpha + \\cos^2\\alpha = 1$.", "Đề cho **chiều cao tầm mắt** thì nhớ **cộng thêm**; góc hạ bằng góc tạo bởi tia nhìn và mặt đất (so le trong). Tính bằng giá trị chưa làm tròn, chỉ làm tròn **ở bước cuối**.", "Hai góc nâng tại hai vị trí: gọi chiều cao là $h$, viết hai khoảng cách $h\\cot\\alpha$, $h\\cot\\beta$; **hiệu (hoặc tổng)** của chúng bằng đoạn đã biết – giải **phương trình bậc nhất** ẩn $h$.", "Tổng $\\sin^2$ các góc đối xứng: **ghép cặp hai góc phụ nhau**, mỗi cặp bằng 1. Biết $\\sin\\alpha + \\cos\\alpha$ thì **bình phương lên** để có $\\sin\\alpha\\cos\\alpha$.", "Điểm 10: thiếu tam giác vuông thì **kẻ thêm đường cao / trung tuyến**; góc lạ ($15^\\circ$, $22{,}5^\\circ$, $36^\\circ$) thì **dựng tam giác cân**; tìm lớn nhất – nhỏ nhất thì dùng $(a - b)^2 \\ge 0$ và tìm **dấu bằng**."], "10|4": ["Viết $a = \\overline{a} \\pm d$ thì $\\overline{a}$ là **số gần đúng**, $d$ là **độ chính xác**; giá trị đúng nằm trong đoạn $[\\overline{a} - d;\\ \\overline{a} + d]$. Sai số tuyệt đối $\\Delta_a = |\\overline{a} - a|$ luôn **không âm**.", "Số trung bình = **tổng các giá trị : cỡ mẫu**; với bảng tần số nhớ **nhân tần số** rồi mới cộng và chia cho $n = m_1 + \\dots + m_k$ (không chia cho số cột). Mốt là **giá trị** có tần số lớn nhất, không phải tần số.", "Trung vị: **sắp xếp trước**! $n$ lẻ lấy số ở vị trí $\\dfrac{n+1}{2}$; $n$ chẵn lấy **trung bình hai số giữa**. Sai số tương đối $\\delta \\le \\dfrac{d}{|\\overline{a}|}$, nhân 100 để ra %.", "Tứ phân vị kiểu SGK Kết nối tri thức: $Q_2 = M_e$; $Q_1$, $Q_3$ là trung vị **nửa trái, nửa phải**. Khi $n$ **lẻ** thì **bỏ** số chính giữa ra, không tính vào nửa nào. Quy tròn theo $d$: lấy **hàng thấp nhất mà $d$ nhỏ hơn 1 đơn vị** của hàng đó.", "Đọc bảng tần số: **cộng dồn tần số** để biết mỗi giá trị chiếm vị trí nào. Phương sai $s^2 = \\dfrac{1}{n}\\sum m_i(x_i - \\overline{x})^2$ – SGK lớp 10 chia cho $n$, **không** chia $n - 1$.", "Công thức nhanh: $s^2 = \\dfrac{1}{n}\\sum x_i^2 - \\overline{x}^2$, nên $\\sum x_i^2 = n(s^2 + \\overline{x}^2)$. Đổi $y = ax + b$: $\\overline{y} = a\\overline{x} + b$, $s_y = |a|s_x$, $s_y^2 = a^2s_x^2$ – **hằng số $b$ không làm đổi độ phân tán**.", "Thêm, bớt, sửa số liệu? Làm việc với **tổng** $\\sum x = n\\overline{x}$: tổng mới chia cỡ mẫu mới. Ẩn là tần số thì lập phương trình từ $n$ và $\\overline{x}$, nhớ **kiểm tra nghiệm là số tự nhiên**.", "Giá trị bất thường: tính $\\Delta_Q = Q_3 - Q_1$ rồi **hai ngưỡng** $Q_1 - 1{,}5\\Delta_Q$ và $Q_3 + 1{,}5\\Delta_Q$; chỉ cần soi $x_{\\min}$ và $x_{\\max}$. Trung vị ít bị giá trị bất thường kéo lệch hơn số trung bình.", "Gộp hai nhóm: **không** lấy trung bình hai số trung bình hay hai phương sai. Tính $\\sum x$ và $\\sum x^2 = n(s^2 + \\overline{x}^2)$ của từng nhóm, cộng lại rồi áp dụng $s^2 = \\dfrac{\\sum x^2}{n} - \\overline{x}^2$.", "Bài cực trị, đếm: chia **trường hợp theo vị trí của ẩn** trong dãy đã sắp xếp (trung vị, tứ phân vị đổi công thức theo vị trí). Muốn một số lớn nhất thì dồn các số khác nhỏ nhất; muốn phương sai lớn nhất thì **dồn số liệu về hai đầu**."], "11|2": ["Đọc bảng trước khi tính: **cỡ mẫu** $n$ = tổng tần số; **độ dài nhóm** $h = a_{i+1} - a_i$; nhóm $[a; b)$ lấy $a$ nhưng **không lấy** $b$.", "**Tần số tích luỹ** = cộng dồn tần số từ nhóm đầu. Số liệu rời rạc dạng $[a; b]$ thì **hiệu chỉnh** thành $[a - 0{,}5; b + 0{,}5)$ rồi mới tính.", "Tìm nhóm chứa $M_e$, $Q_1$, $Q_3$: tính mốc $\\dfrac n2$, $\\dfrac n4$, $\\dfrac{3n}{4}$, rồi lấy nhóm **đầu tiên** có tần số tích luỹ **lớn hơn hoặc bằng** mốc. Nhóm chứa mốt thì chỉ cần **tần số lớn nhất**.", "Số trung bình dùng **giá trị đại diện** $x_i = \\dfrac{a_i + a_{i+1}}{2}$, không dùng đầu mút. Giữ **phân số chính xác**, chỉ làm tròn ở **bước cuối**.", "Mốt: nhóm chứa mốt là **nhóm đầu** thì $m_{j-1} = 0$, là **nhóm cuối** thì $m_{j+1} = 0$. Mốt luôn lệch về phía nhóm kề có tần số **lớn hơn**.", "Bảng **tần số tương đối** (%): coi $n = 100$. Bảng **tần số tích luỹ**: tần số nhóm $i$ = tích luỹ nhóm $i$ − tích luỹ nhóm $i - 1$. Nhóm dài ngắn khác nhau: dùng **độ dài của chính nhóm chứa** $M_e$.", "Bài toán ngược (biết $\\bar x$, $M_e$, $M_0$ tìm tần số $x$): nhớ **cỡ mẫu cũng chứa** $x$. Giá trị $M_e$ (hay $Q_1, Q_3, M_0$) cho biết luôn **nhóm chứa** nó. Giải xong **thử lại**.", "Gộp hai mẫu: **cộng tần số** từng nhóm rồi mới tính – không lấy trung bình hai số trung bình. Mọi giá trị biến đổi $y = ax + b$ thì $\\bar y = a\\bar x + b$, $M_e' = aM_e + b$.", "Đặt ẩn $x$ ở nhóm nào thì viết lại **cả** $n$, **cả** tần số tích luỹ theo $x$. Hai ẩn thì cần **hai dữ kiện** (cỡ mẫu, $\\bar x$, $M_e$, $Q_1$, $Q_3$, $M_0$) để lập hệ.", "Điều kiện \\\"nhóm chứa trung vị là …\\\" khi và chỉ khi $m_1 + \\dots + m_{p-1} < \\dfrac n2 \\le m_1 + \\dots + m_p$. Câu \\\"ít nhất/nhiều nhất\\\": giải bất phương trình, lấy số nguyên phù hợp rồi **thử hai giá trị liền kề**."], "12|2": ["Khoảng biến thiên của mẫu ghép nhóm: **$R = a_{k+1} - a_1$** – lấy **đầu mút phải của nhóm cuối** trừ **đầu mút trái của nhóm đầu**. Cỡ mẫu $n$ là **tổng các tần số**, không phải số nhóm!", "Nhóm chứa $Q_1$ (hay $Q_2$, $Q_3$): tính $\\frac n4$ ($\\frac n2$, $\\frac{3n}{4}$), lập **tần số tích luỹ**, chọn **nhóm đầu tiên** có tần số tích luỹ $\\ge$ số đó. Nhóm có tần số lớn nhất **không** phải nhóm chứa $Q$.", "$Q_1 = a_p + \\dfrac{\\frac n4 - C}{m_p}(a_{p+1} - a_p)$: $a_p$ là **đầu mút trái** nhóm chứa $Q_1$, $C$ là tổng tần số các nhóm **đứng trước**, $m_p$ là tần số **của chính nhóm đó**.", "$\\Delta_Q = Q_3 - Q_1$ (**hiệu**, không phải tổng). Phương sai **chia cho $n$** và nhớ **trừ $\\bar x^2$**: $s^2 = \\frac{1}{n}\\sum m_ix_i^2 - \\bar x^2$. Độ lệch chuẩn $s = \\sqrt{s^2}$ – **làm tròn ở bước cuối**.", "Bảng cho **tần số tích luỹ**: tần số mỗi nhóm = hiệu hai cột liên tiếp, $n$ = số cuối cùng. Bảng cho **tần số tương đối (%)**: coi như $n = 100$, mọi công thức vẫn dùng được.", "Cộng cùng số $c$ vào mọi giá trị: $R$, $\\Delta_Q$, $s^2$, $s$ **không đổi**. Nhân mọi giá trị với $k > 0$: $R$, $\\Delta_Q$, $s$ **nhân $k$**, còn $s^2$ **nhân $k^2$**. Đổi giờ ra phút là nhân 60!", "Bảng có ẩn $x$: dùng **cỡ mẫu** ($\\sum m_i = n$) và **số trung bình** ($\\sum m_ix_i = n\\bar x$) để lập phương trình. Gộp hai lớp: **cộng tần số từng nhóm** rồi tính lại – không lấy trung bình hai số đặc trưng.", "Chỉ biết $n$, $\\bar x$, $s^2$? Đổi ra hai tổng: **$\\sum x = n\\bar x$**, **$\\sum x^2 = n(s^2 + \\bar x^2)$**. Thêm, bớt, sửa số liệu hay gộp lớp đều làm trên hai tổng này rồi tính lại $s^2 = \\frac{\\sum x^2}{n} - \\bar x^2$.", "Giá trị bất thường: $x > Q_3 + 1{,}5\\Delta_Q$ hoặc $x < Q_1 - 1{,}5\\Delta_Q$. Nhóm có độ dài khác nhau: trong công thức $Q$ phải dùng **độ dài của chính nhóm chứa $Q$**. Thêm số liệu bằng $\\bar x$ thì $s^2$ **giảm**: $s'^2 = \\frac{ns^2}{n+t}$.", "Câu VDC có ẩn ở tần số: $\\Delta_Q$, $Q$, $s^2$ là **hàm của $x$** – xác định nhóm chứa theo từng khoảng của $x$, hoặc **lập bảng giá trị (TABLE)**. Với $y = ax + b$, $a < 0$: **thứ tự đảo**, $Q_1' = aQ_3 + b$, $s_y = |a|\\,s_x$."]});

/* web bản 101 – bí kíp: Lớp 12 Chương IV */
Object.assign(window.VG_BIKIP = window.VG_BIKIP || {}, {"12|3": ["Nguyên hàm của $x^{n}$: **tăng số mũ thêm 1 rồi chia cho số mũ mới**: $\\int x^{n}dx = \\dfrac{x^{n+1}}{n+1} + C$. Đừng quên **$+ C$**, và $\\int \\dfrac{dx}{x} = \\ln|x| + C$ (không dùng công thức luỹ thừa cho $\\alpha = -1$)!", "Tích phân $\\int_a^b f(x)dx = F(b) - F(a)$: **cận trên trừ cận dưới**. Đổi chỗ hai cận thì **đổi dấu**, hai cận bằng nhau thì bằng **$0$**.", "Nhớ **dấu trừ**: $\\int \\sin x\\,dx = -\\cos x + C$ và $\\int \\dfrac{dx}{\\sin^{2}x} = -\\cot x + C$. Diện tích là $\\int |f|$, thể tích quay quanh $Ox$ là **$\\pi\\int f^{2}$** – có $\\pi$, có bình phương.", "Gặp **tích, thương, căn, bình phương** thì **biến đổi trước** (khai triển, chia từng hạng tử, đổi $\\sqrt{x} = x^{\\frac{1}{2}}$) rồi mới dùng bảng nguyên hàm. Muốn chắc: **đạo hàm đáp án** xem có ra hàm ban đầu không.", "Tính tích phân: tìm **một** nguyên hàm (bỏ $C$), thay cận cẩn thận – số âm phải **đặt trong ngoặc**. Nhớ $e^{\\ln a} = a$, $\\ln e = 1$, $\\cos\\pi = -1$.", "Diện tích hình phẳng: **tìm giao điểm** để có cận, rồi lấy **\"hàm trên trừ hàm dưới\"**. Hàm **đổi dấu** trong đoạn thì phải **tách đoạn** – không được tính $\\int_a^b f$ một lần!", "Bài thực tế: **vận tốc** là nguyên hàm của **gia tốc**, **quãng đường** là tích phân của **vận tốc** (vận tốc đổi dấu thì lấy $|v|$). Xe **dừng khi $v = 0$** – đó chính là cận trên.", "Khối **vành khăn**: $V = \\pi\\int (f^{2} - g^{2})dx$ – bình phương **từng hàm** rồi trừ, **không** bình phương hiệu. Vật thể có mặt cắt: $V = \\int S(x)dx$, $S(x)$ đã là diện tích nên **không nhân $\\pi$**.", "Gặp **tham số** ($m$, $k$, $a$) trong cận hoặc trong hàm: tính tích phân **theo tham số** trước, rồi lập phương trình. Nhớ đối chiếu **điều kiện** để loại nghiệm.", "Vận dụng cao: **đặt ẩn cho tích phân** ($I = \\int_0^1 f$ là hằng số), **đồng nhất hệ số** khi $F'(x) = f(x)$, **đạo hàm theo cận** để tìm cực trị diện tích, dùng **tính đối xứng** của đồ thị. Viết rõ từng bước – tu tiên không vội!"]});
/* Lớp 8 – Chương IV (8|3) và Chương IX (8|8) – web bản 121 */
Object.assign(window.VG_BIKIP = window.VG_BIKIP || {}, {"8|3": ["Thalès: $MN \\parallel BC$ thì $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$. Luôn đọc tỉ số **từ đỉnh chung** $A$ đi ra, cạnh nhỏ trên cạnh lớn.", "Ba kiểu tỉ lệ hay dùng: $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$, $\\dfrac{AM}{MB} = \\dfrac{AN}{NC}$, $\\dfrac{MB}{AB} = \\dfrac{NC}{AC}$. Chọn kiểu có **nhiều số đã biết** nhất.", "Có đoạn **song song** $MN$ cần tính? Dùng **hệ quả**: $\\dfrac{MN}{BC} = \\dfrac{AM}{AB}$ – chú ý mẫu là **cả cạnh** $AB$, không phải $MB$.", "Muốn chứng minh song song: tính hai tỉ số $\\dfrac{AM}{MB}$ và $\\dfrac{AN}{NC}$ – bằng nhau thì dùng **Thalès đảo**.", "**Đường trung bình**: hai trung điểm thì song song và bằng nửa cạnh thứ ba. Gặp trung điểm, nghĩ ngay đến đường trung bình!", "**Phân giác**: $\\dfrac{DB}{DC} = \\dfrac{AB}{AC}$. Chia $BC$ theo tỉ lệ hai cạnh kề: $DB = \\dfrac{BC \\cdot AB}{AB + AC}$.", "Biết **tổng hoặc hiệu** hai đoạn tỉ lệ: dùng dãy tỉ số bằng nhau $\\dfrac{a}{b} = \\dfrac{c}{d} = \\dfrac{a \\pm c}{b \\pm d}$.", "Hình thang: kẻ thêm **đường chéo** để có hai tam giác, áp dụng Thalès hai lần rồi cộng đoạn thẳng.", "Tỉ số trên một đường thẳng khó tính? **Kẻ đường song song** qua một điểm đã biết để tạo cặp tam giác có Thalès.", "Bài VDC: đặt ẩn $x$ cho đoạn cần tìm, lập **tỉ lệ thức** hoặc phương trình; cuối cùng kiểm tra $x$ dương và nằm trong đoạn."], "8|8": ["Đồng dạng: góc tương ứng bằng nhau, cạnh tương ứng tỉ lệ. Viết kí hiệu **đúng thứ tự đỉnh** rồi mới lập tỉ số.", "Tỉ số đồng dạng $k$: chu vi, đường cao nhân $k$; **diện tích nhân $k^2$**. Biết tỉ số diện tích thì **lấy căn**.", "Ba trường hợp: c.c.c – c.g.c (góc **xen giữa**) – g.g. Tam giác chung góc thì cặp cạnh tương ứng thường là cặp **chéo**.", "Pythagore: cạnh huyền$^2$ = tổng bình phương hai cạnh góc vuông. Nhớ bộ ba $3$–$4$–$5$, $5$–$12$–$13$, $8$–$15$–$17$.", "Tam giác vuông: tìm **một góc nhọn bằng nhau** (chung góc, đối đỉnh, cùng phụ với một góc) là có đồng dạng.", "Đường cao trong tam giác vuông: $AB^2 = BH \\cdot BC$, $AH^2 = BH \\cdot HC$, $AH \\cdot BC = AB \\cdot AC$ – chứng minh lại từ tam giác đồng dạng khi trình bày.", "Bài thực tế (bóng nắng, gương, sông, cột đèn): vẽ hai tam giác vuông, chỉ ra góc nhọn bằng nhau rồi lập **tỉ lệ thức**.", "Hệ thức tích $AB \\cdot CD = EF \\cdot GH$: chuyển thành tỉ lệ thức $\\dfrac{AB}{EF} = \\dfrac{GH}{CD}$, rồi tìm hai tam giác chứa bốn đoạn đó.", "Diện tích phần còn lại: $S_{\\text{tứ giác}} = S - S_{\\text{tam giác nhỏ}}$; hai tam giác chung đường cao thì tỉ số diện tích bằng tỉ số đáy.", "VDC: dựng **đường phụ** (phân giác, đường cao, đường song song) để tạo tam giác đồng dạng; đặt ẩn, lập phương trình, giải bằng phân tích nhân tử."]});
/* Lớp 11 – Chương IV (11|3) – web bản 133 */
Object.assign(window.VG_BIKIP = window.VG_BIKIP || {}, {"11|3": ["Tìm **giao tuyến**: tìm 2 điểm chung. Điểm chung thứ hai thường là **giao của hai đường thẳng** nằm trong hai mặt phẳng và **cùng nằm trong mặt đáy**.", "Hai mặt phẳng chứa **hai đường song song** (ví dụ $AB \\parallel CD$) và có 1 điểm chung $S$: giao tuyến qua $S$ **song song** $AB$.", "Tìm **giao điểm** $d \\cap (P)$: chọn mặt phẳng phụ chứa $d$ (thường là mặt chứa đỉnh hình chóp), tìm giao tuyến với $(P)$, rồi cắt $d$.", "Chứng minh $a \\parallel (P)$: tìm trong $(P)$ một đường **song song với $a$** – hay dùng **đường trung bình** hoặc **Thalès đảo**.", "Chứng minh $(P) \\parallel (Q)$: chỉ ra **hai đường cắt nhau** trong $(P)$ cùng song song $(Q)$.", "**Thiết diện**: đi lần lượt từng mặt, mỗi mặt một đoạn giao tuyến; gặp quan hệ song song thì kẻ **đường song song**.", "Tính **tỉ số** trên một đường thẳng: đưa về một mặt phẳng, kẻ **đường song song phụ** rồi dùng Thalès (hoặc Menelaus).", "**Thalès trong không gian**: 3 mặt phẳng song song – lập tỉ lệ $\\dfrac{AB}{A'B'} = \\dfrac{BC}{B'C'}$ rồi nhân chéo.", "**Phép chiếu song song** giữ: thẳng hàng, song song, **tỉ số trên cùng đường thẳng/đường song song**; không giữ độ dài, góc.", "Bài **VDC**: đặt tỉ số $\\dfrac{SM}{SA} = m$, kẻ qua tâm $O$ của đáy, dùng giao điểm với $SO$ và Thalès; kiểm tra lại bằng trường hợp đặc biệt (trung điểm)."]});
/* Lớp 11 – Chương V (11|4) – web bản 135 – 29/11/2026 */
Object.assign(window.VG_BIKIP = window.VG_BIKIP || {}, {"11|4": ["Gặp $\\lim$ của **phân thức**: so bậc tử và mẫu trước khi tính – bậc bằng nhau thì lấy **tỉ số hệ số cao nhất**.", "Có luỹ thừa $a^n$: chia tử và mẫu cho **luỹ thừa có cơ số lớn nhất**; nhớ $\\lim q^n = 0$ khi $|q| < 1$.", "**Cấp số nhân lùi vô hạn**: $S = \\dfrac{u_1}{1 - q}$ – cẩn thận dấu của $q$ khi tính $1 - q$.", "Số **thập phân tuần hoàn**: chu kì $k$ chữ số ứng với mẫu $\\underbrace{99\\dots9}_{k}$; phần không tuần hoàn tách riêng.", "Dạng $\\dfrac{0}{0}$: **phân tích nhân tử** (đa thức) hoặc **nhân liên hợp** (căn) để rút gọn $x - x_0$.", "Dạng $\\infty - \\infty$ có căn: **nhân liên hợp**; khi $x \\to -\\infty$ nhớ $\\sqrt{x^2} = -x$.", "Giới hạn **một bên**: bỏ dấu $|\\ |$ theo dấu của $x - x_0$; giới hạn vô cực thì xét **dấu của mẫu**.", "**Tìm tham số** để giới hạn hữu hạn khi mẫu $\\to 0$: cho tử bằng 0 tại điểm đó trước.", "**Liên tục tại điểm nối**: giới hạn trái = giới hạn phải = giá trị hàm tại điểm đó.", "**Chứng minh có nghiệm**: tìm $a, b$ với $f(a) f(b) < 0$; đếm nghiệm bằng số khoảng đổi dấu kết hợp bậc của đa thức."]});
