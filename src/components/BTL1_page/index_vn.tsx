import { Header } from "../header"
import Member from "../member"

export default function BTL1VN(){
    return (
        <>
        <Header title="BTL1 - Học máy với dữ liệu bảng (tabular data)" subs={[]} />
        <Member />

        <section className="section">
        <h2 className="section-title">Dataset</h2>
        <p>Dữ liệu cho bài tập lớn này bao gồm hơn 10k entries về các chi tiết của các mẫu xe, dùng để dự đoán giá thành của mẫu xe đó.</p>
        <p>Dữ liệu này được lấy tại <a href="https://www.kaggle.com/datasets/CooperUnion/cardataset/data">kaggle</a>.</p>
        </section>

        <section className="section">
        <h2 className="section-title">Pipeline Học Máy Truyền Thống</h2>
        <h3><em>Khám phá dữ liệu (EDA)</em></h3>
        <h4><em>Thông tin chung</em></h4>
        <p>Bộ dữ liệu có 11914 entries, với 15 cột đặc trưng. Bao gồm 8 cột phân loại và 8 cột số.</p>
        
        <h4><em>Phân phối dữ liệu</em></h4>
        <p><strong>Tóm tắt:</strong></p>
        <ul>
        <li>Bộ dữ liệu có các mẫu xe từ năm 1990 đến 2017.</li>
        <li>Giá trung bình của một chiếc xe là 40594.737 với nhiều biến thiên.</li>
        <li>Các mẫu xe có phạm vi độ nổi tiếng rộng, từ 2 đến 5657.</li>
        <li>Hầu hết các đặc trưng đều có rất nhiều biến thiên.</li>
        </ul>
        <p>Biểu đồ phân phối của cột "msrp":</p>
        <img src="plots/msrp_before.png" alt="Biểu đồ phân phối MSRP trước khi xử lý" />
        <p>Kết luận:</p>
        <ul>
        <li>Dữ liệu bị lệch phải rất nhiều.</li>
        <li>Nhiều giá trị nằm trong khoảng 0 - 100k.</li>
        </ul>
        <p>Chúng tôi quyết định áp dụng IQR trong bước tiền xử lý để loại bỏ các ngoại lệ và giảm độ lệch.</p>

        <h4><em>Mối quan hệ giữa các đặc trưng</em></h4>
        <p>Chúng tôi khám phá mối quan hệ của các đặc trưng số với 'msrp_log' thông qua điều chỉnh mô hình đa thức với bậc 1, 2 và 3.</p>
        <img src="plots/n_door_poly_fit.png" alt="Poly fit số cửa" />
        <img src="plots/year_poly_fit.png" alt="Poly fit năm" />
        <img src="plots/city_poly_fit.png" alt="Poly fit city mpg" />
        <img src="plots/engine_cyllinder_poly_fit.png" alt="Poly fit số xy lanh" />
        <img src="plots/engine_hp_poly_fit.png" alt="Poly fit công suất động cơ" />
        <img src="plots/highway_poly_fit.png" alt="Poly fit highway mpg" />
        <p>Kết luận:</p>
        <ul>
        <li>Nhiều đặc trưng không phải đa thức, một số bị lệch rất nhiều, như số cánh cửa.</li>
        <li>Năm và công suất động cơ khá gần với đa thức, nhưng vẫn có độ sai số rất cao.</li>
        </ul>
        <p>Đây là một sơ đồ nhiệt hiển thị mối tương quan giữa từng biến, với 1 là tương quan rất mạnh.</p>
        <img src="plots/corr_heatmap.png" alt="Heatmap tương quan" />

        <h3><em>Tiền xử lý</em></h3>
        <p>Nhóm chúng tôi loại bỏ tất cả các entries rỗng và trùng lặp, sau đó áp dụng IQR để giảm các ngoại lệ trong dữ liệu:</p>
        <p>Điều này giảm số lượng entries xuống 10146, vẫn trên 10k.</p>
        <p>IQR cũng giảm độ lệch trong dữ liệu.</p>
        <img src="plots/msrp_after_irq.png" alt="Biểu đồ MSRP sau khi xử lý IQR" />

        <h3>Huấn luyện và kiểm thử các mô hình hồi quy truyền thống</h3>
        <h4><em>Siêu tham số</em></h4>
        <ul>
        <li>precision: Kiểm soát cách đầu ra được in, hiện tại là 7 chữ số.</li>
        <li>pca: n_components cho PCA, hiện tại là 90%</li>
        <li>test ratio: tỷ lệ kích thước kiểm thử, hiện tại là 20%</li>
        <li>scaler: sử dụng StandardScaler hoặc MinMaxScaler, hiện tại là standard</li>
        </ul>

        <h4><em>Bộ tiền xử lý</em></h4>
        <p>Dữ liệu được chia thành 2 phần, số và phân loại.</p>
        <ul>
        <li>Dữ liệu số được chia tỷ lệ bằng cách sử dụng standard scaler hoặc min-max scaler, có thể cấu hình làm siêu tham số</li>
        <li>Dữ liệu phân loại được mã hóa bằng bộ mã hóa onehot</li>
        </ul>

        <h4><em>Các mô hình</em></h4>
        <p>Nhóm chúng tôi điều chỉnh dữ liệu cho các mô hình này:</p>
        <ul>
        <li>Hồi quy tuyến tính</li>
        <li>Hồi quy Lasso</li>
        <li>Hồi quy Logistic</li>
        <li>Hồi quy Rừng ngẫu nhiên, n = 50 và 100</li>
        <li>Hồi quy Vector hỗ trợ</li>
        <li>Bộ hồi quy KNN, k = 5, 10, và 50</li>
        </ul>

        <h4><em>Kết quả</em></h4>
        <p><strong>Tóm tắt</strong></p>
        <img src="plots/linear.png" alt="Linear Regression" />
        <img src="plots/lasso.png" alt="Lasso Regression" />
        <img src="plots/logistic.png" alt="Logistic Regression" />
        <img src="plots/random_forest_50.png" alt="Random Forest 50" />
        <img src="plots/random_forest_100.png" alt="Random Forest 100" />
        <img src="plots/SVR.png" alt="SVR" />
        <img src="plots/KNN_5.png" alt="KNN 5" />
        <img src="plots/KNN_10.png" alt="KNN 10" />
        <img src="plots/KNN_50.png" alt="KNN 50" />
        <ul>
        <li><p>Rừng ngẫu nhiên (n=50) đạt khả năng khái quát hóa tốt nhất (sai số bình phương trung bình kiểm thử thấp nhất), thậm chí vượt qua phiên bản n=100. Điều này gợi ý nhiều cây hơn không phải lúc nào cũng cải thiện hiệu suất kiểm thử và có thể hơi quá khớp trên bộ dữ liệu này.</p>
        </li>
        <li><p>KNN thể hiện hiệu suất giảm dần khi k tăng, điều này phù hợp với mô hình trở nên quá mịn (độ chênh lệch cao). k=5 là tốt nhất trong ba lựa chọn được kiểm thử.</p>
        </li>
        <li><p>Bộ hồi quy Vector hỗ trợ hoạt động rất kém trên bộ dữ liệu này, với R² rất thấp, có thể do nhạy cảm với siêu tham số.</p>
        </li>
        <li><p>Hồi quy tuyến tính và Lasso hoạt động gần như giống hệt nhau, gợi ý quy chuẩn L1 không có nhiều tác động — có khả năng là vì có quá nhiều đặc trưng đóng góp nhỏ.</p>
        </li>
        <li><p>Hồi quy Logistic không phù hợp cho bộ dữ liệu này (không có gì đáng ngạc nhiên có MSE và R² tồi tệ hơn).</p>
        </li>
        <li><p>Các mô hình Rừng ngẫu nhiên vượt trội hơn đáng kể so với các phương pháp tuyến tính — ngụ ý mục tiêu có các mối quan hệ phi tuyến đáng kể mà các ensemble tree capture tốt.</p>
        </li>
        <li><p>MSE huấn luyện cho Rừng ngẫu nhiên thấp hơn nhiều so với các mô hình khác, điều này cho thấy khả năng khớp với dữ liệu huấn luyện mà không có quá khớp lớn (với R² kiểm thử mạnh).</p>
        </li>
        </ul>

        </section>
        </>
    )
}
