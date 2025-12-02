import { Header } from "../header"
import Member from "../member"

export default function BTL3VN(){
    return (
        <>
        <Header title="BTL3 - Học máy với dữ liệu hình ảnh (image data)" subs={[]} />
        <Member />

        <section className="section">
        <h2 className="section-title">Dataset</h2>
        <p>Bộ dữ liệu bao gồm 6862 hình ảnh về thời tiết. Bao gồm 11 loại:</p>
        <ul>
        <li>sương (dew) - 698 ảnh</li>
        <li>sương mù/khói bụi (fogsmog) - 851 ảnh</li>
        <li>sương giá (frost) - 475 ảnh</li>
        <li>men (glaze) - 639 ảnh</li>
        <li>mưa đá (hail) - 591 ảnh</li>
        <li>sét (lightning) - 377 ảnh</li>
        <li>mưa (rain) - 526 ảnh</li>
        <li>cầu vồng (rainbow) - 232 ảnh</li>
        <li>sương muối (rime) - 1160 ảnh</li>
        <li>bão cát (sandstorm) - 692 ảnh</li>
        <li>tuyết (snow) - 621 ảnh</li>
        </ul>
        <img src="./plots/weather_sample.png" alt="Sample weather images" />
        <p>Dữ liệu này được lấy tại <a href="https://www.kaggle.com/datasets/jehanbhathena/weather-dataset">kaggle</a>.</p>
        </section>

        <section className="section">
        <h2 className="section-title">Quy trình (Pipeline)</h2>
        <p>Mỗi hình ảnh được đưa qua một bộ trích xuất đặc trưng trước khi vào phần đầu phân loại cổ điển.</p>
        <p>Các đặc trưng đã trích xuất có thể được tìm thấy trong thư mục <code>./features</code> cho tất cả các bộ trích xuất đặc trưng liên quan.</p>
        </section>

        <section className="section">
        <h2 className="section-title">Bộ trích xuất đặc trưng</h2>
        <table>
        <thead>
        <tr>
        <th style={{textAlign : "left"}}>Mô hình</th>
        <th style={{textAlign : "center"}}>Kích thước đặc trưng</th>
        <th style={{textAlign : "left"}}>Mô tả</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td style={{textAlign : "left"}}><strong>EfficientNet</strong></td>
        <td style={{textAlign : "center"}}>1,536</td>
        <td style={{textAlign : "left"}}>Dựa trên CNN, cơ sở mạnh cho đặc trưng thị giác</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DINOv2</strong></td>
        <td style={{textAlign : "center"}}>384</td>
        <td style={{textAlign : "left"}}>ViT tự giám sát, đặc trưng mang tính ngữ nghĩa cao</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>Swin Transformer</strong></td>
        <td style={{textAlign : "center"}}>768</td>
        <td style={{textAlign : "left"}}>Transformer phân cấp, hiểu tốt về không gian</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DeiT</strong></td>
        <td style={{textAlign : "center"}}>384</td>
        <td style={{textAlign : "left"}}>Vision Transformer hiệu quả về dữ liệu</td>
        </tr>
        </tbody>
        </table>
        </section>

        <section className="section">
        <h2 className="section-title">Bộ phân loại</h2>
        <p>Mỗi bộ trích xuất được đánh giá với ba bộ phân loại cổ điển:</p>
        <ul>
        <li><p>SVM (Máy Vector Hỗ trợ)</p>
        </li>
        <li><p>Hồi quy Logistic</p>
        </li>
        <li><p>Rừng ngẫu nhiên (Random Forest) (n=50 và n=100)</p>
        </li>
        </ul>
        </section>

        <section className="section">
        <h2 className="section-title">So sánh độ chính xác kết quả</h2>
        <table>
        <thead>
        <tr>
        <th style={{textAlign : "left"}}>Bộ trích xuất đặc trưng</th>
        <th style={{textAlign : "center"}}>SVM</th>
        <th style={{textAlign : "center"}}>Hồi quy Logistic</th>
        <th style={{textAlign : "center"}}>Rừng ngẫu nhiên (k = 50)</th>
        <th style={{textAlign : "center"}}>Rừng ngẫu nhiên (k = 100)</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td style={{textAlign : "left"}}><strong>EfficientNet</strong></td>
        <td style={{textAlign : "center"}}>0.83</td>
        <td style={{textAlign : "center"}}>0.84</td>
        <td style={{textAlign : "center"}}>0.74</td>
        <td style={{textAlign : "center"}}>0.76</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DINOv2</strong></td>
        <td style={{textAlign : "center"}}>0.87</td>
        <td style={{textAlign : "center"}}><strong>0.91</strong></td>
        <td style={{textAlign : "center"}}>0.87</td>
        <td style={{textAlign : "center"}}>0.88</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>Swin</strong></td>
        <td style={{textAlign : "center"}}>0.88</td>
        <td style={{textAlign : "center"}}><strong>0.90</strong></td>
        <td style={{textAlign : "center"}}>0.80</td>
        <td style={{textAlign : "center"}}>0.82</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DeiT</strong></td>
        <td style={{textAlign : "center"}}>0.82</td>
        <td style={{textAlign : "center"}}>0.84</td>
        <td style={{textAlign : "center"}}>0.76</td>
        <td style={{textAlign : "center"}}>0.79</td>
        </tr>
        </tbody>
        </table>
        </section>
            <h3>Phân bố màu sắc theo lớp</h3>
            <p>Dưới đây là các biểu đồ phân bố màu sắc cho từng lớp thời tiết. Các hình này giúp nhận diện các màu sắc chủ đạo và sự đa dạng trong từng lớp, hữu ích cho việc trích xuất đặc trưng và lý giải hiệu suất mô hình.</p>
            <div className="color-dist-images">
                <img src="plots/color_dist_dew.png" alt="Phân bố màu sắc - dew" />
                <img src="plots/color_dist_fog.png" alt="Phân bố màu sắc - fogsmog" />
                <img src="plots/color_dist_frost.png" alt="Phân bố màu sắc - frost" />
                <img src="plots/color_dist_glaze.png" alt="Phân bố màu sắc - glaze" />
                <img src="plots/color_dist_hail.png" alt="Phân bố màu sắc - hail" />
                <img src="plots/color_dist_lightning.png" alt="Phân bố màu sắc - lightning" />
                <img src="plots/color_dist_rain.png" alt="Phân bố màu sắc - rain" />
                <img src="plots/color_dist_rainbow.png" alt="Phân bố màu sắc - rainbow" />
                <img src="plots/color_dist_rime.png" alt="Phân bố màu sắc - rime" />
                <img src="plots/color_dist_sandstorm.png" alt="Phân bố màu sắc - sandstorm" />
                <img src="plots/color_dist_snow.png" alt="Phân bố màu sắc - snow" />
            </div>
            <p><strong>Kết luận:</strong> Mỗi lớp thời tiết có đặc trưng màu sắc riêng biệt. Ví dụ, tuyết và sương giá chủ yếu là tông sáng, trong khi bão cát và mưa có màu tối, đất hơn. Sự khác biệt này có thể tận dụng để cải thiện độ chính xác phân loại và khả năng giải thích mô hình.</p>

        <section className="section">
        <h2 className="section-title">Cấu hình hoạt động tốt nhất</h2>
        <table>
        <thead>
        <tr>
        <th style={{textAlign : "left"}}>Bộ trích xuất</th>
        <th style={{textAlign : "left"}}>Bộ phân loại</th>
        <th style={{textAlign : "left"}}>Độ chính xác</th>
        <th style={{textAlign : "left"}}>Macro F1</th>
        <th style={{textAlign : "left"}}>Weighted F1</th>
        <th style={{textAlign : "left"}}>Ghi chú</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td style={{textAlign : "left"}}><strong>DINOv2</strong></td>
        <td style={{textAlign : "left"}}><strong>Hồi quy Logistic</strong></td>
        <td style={{textAlign : "left"}}><strong>0.91</strong></td>
        <td style={{textAlign : "left"}}>0.92</td>
        <td style={{textAlign : "left"}}>0.91</td>
        <td style={{textAlign : "left"}}>Cân bằng tuyệt vời giữa recall &amp; precision cho mọi lớp</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>Swin</strong></td>
        <td style={{textAlign : "left"}}>Hồi quy Logistic</td>
        <td style={{textAlign : "left"}}>0.90</td>
        <td style={{textAlign : "left"}}>0.90</td>
        <td style={{textAlign : "left"}}>0.90</td>
        <td style={{textAlign : "left"}}>Transformer cạnh tranh, khả năng khái quát mạnh mẽ</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DINOv2</strong></td>
        <td style={{textAlign : "left"}}>Rừng ngẫu nhiên (100)</td>
        <td style={{textAlign : "left"}}>0.88</td>
        <td style={{textAlign : "left"}}>0.89</td>
        <td style={{textAlign : "left"}}>0.88</td>
        <td style={{textAlign : "left"}}>Kết quả rất ổn định</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>EfficientNet</strong></td>
        <td style={{textAlign : "left"}}>Hồi quy Logistic</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>Cơ sở tốt nhất dựa trên CNN</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DeiT</strong></td>
        <td style={{textAlign : "left"}}>Hồi quy Logistic</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>0.85</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>Ổn định nhưng hơi yếu hơn so với DINOv2/Swin</td>
        </tr>
        </tbody>
        </table>
        </section>

        <section className="section">
        <h2 className="section-title">Ghi chú về hiệu suất</h2>
        <h3>Bộ trích xuất CNN (EfficientNet)</h3>
        <ol>
        <li><p>EfficientNet cung cấp kết quả nền vững chắc.</p>
        </li>
        <li><p>Mô hình hoạt động tốt nhất với Hồi quy Logistic.</p>
        </li>
        <li><p>Độ chính xác thấp hơn một chút so với các bộ trích xuất dựa trên Transformer, phản ánh lợi thế biểu diễn của đặc trưng kiểu ViT (Vision Transformer).</p>
        </li>
        </ol>

        <h3>Bộ trích xuất dựa trên Transformer (DINOv2, Swin, DeiT)</h3>
        <ol>
        <li><p><strong>DINOv2</strong>: Cho hiệu suất tổng thể tốt nhất, nhờ đặc trưng tự giám sát mang tính ngữ nghĩa mạnh.</p>
        </li>
        <li><p><strong>Swin</strong>: Hiệu suất gần với <strong>DINOv2</strong>, thấp hơn một chút về macro F1 nhưng có độ nhất quán recall cao giữa các lớp.</p>
        </li>
        <li><p><strong>DeiT</strong>: Kết quả cạnh tranh với vector đặc trưng nhỏ hơn, cho thấy hiệu quả tốt hơn trên tập dữ liệu vừa phải.</p>
        </li>
        </ol>

        <h3>Rừng ngẫu nhiên</h3>
        <ul>
        <li><p>Độ chính xác của rừng ngẫu nhiên tăng nhẹ từ 50 → 100 cây (cho thấy chưa đạt ngưỡng "bão hòa"). Tuy nhiên, trung bình vẫn thấp hơn ~10% so với SVM hoặc Hồi quy Logistic.</p>
        </li>
        <li><p>Rừng ngẫu nhiên có recall cao hơn với các lớp xuất hiện thường xuyên (như rime, fogsmog) nhưng precision giảm dần với các lớp nhỏ hơn (snow, rainbow).</p>
        </li>
        </ul>

        <h3>Ghi chú tổng quát:</h3>
        <ul>
        <li><p>DINOv2 + Hồi quy Logistic đạt độ chính xác cao nhất (91%) và macro F1 (0.92).</p>
        </li>
        <li><p>Swin + Hồi quy Logistic đứng thứ hai sát nút (90% chính xác). Cần thêm dữ liệu kiểm thử để xác định mô hình nào tổng quát tốt hơn.</p>
        </li>
        <li><p>Các mô hình Rừng ngẫu nhiên kém hiệu quả hơn với các vector đặc trưng kích thước lớn, có thể do chiến lược chia nhánh thông thường không nắm bắt tốt các đặc trưng phức tạp trong không gian nhúng cao.</p>
        </li>
        <li><p>SVM và Hồi quy Logistic xử lý hiệu quả các vector nhúng nhiều chiều và tổng quát tốt hơn. Đặc biệt Hồi quy Logistic cho thấy dữ liệu trở nên gần tuyến tính trong không gian đặc trưng mới.</p>
        </li>
        <li><p>Các đặc trưng dựa trên Transformer vượt trội hơn các đặc trưng CNN trong nhận dạng hiện tượng thời tiết đa dạng, cho thấy sức mạnh của cơ chế tự giám sát và chú ý phân cấp trong việc nhúng dữ liệu cho nhiệm vụ này.</p>
        </li>
        </ul>
        </section>

        <section className="section">
        <h2 className="section-title">Tóm tắt 5 kết quả hàng đầu</h2>
        <table>
        <thead>
        <tr>
        <th style={{textAlign : "left"}}>Bộ trích xuất</th>
        <th style={{textAlign : "left"}}>Bộ phân loại</th>
        <th style={{textAlign : "left"}}>Độ chính xác</th>
        <th style={{textAlign : "left"}}>Macro F1</th>
        <th style={{textAlign : "left"}}>Weighted F1</th>
        <th style={{textAlign : "left"}}>Ghi chú</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td style={{textAlign : "left"}}><strong>DINOv2</strong></td>
        <td style={{textAlign : "left"}}><strong>Hồi quy Logistic</strong></td>
        <td style={{textAlign : "left"}}><strong>0.91</strong></td>
        <td style={{textAlign : "left"}}>0.92</td>
        <td style={{textAlign : "left"}}>0.91</td>
        <td style={{textAlign : "left"}}>Cân bằng tuyệt vời giữa recall &amp; precision cho mọi lớp</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>Swin</strong></td>
        <td style={{textAlign : "left"}}>Hồi quy Logistic</td>
        <td style={{textAlign : "left"}}>0.90</td>
        <td style={{textAlign : "left"}}>0.90</td>
        <td style={{textAlign : "left"}}>0.90</td>
        <td style={{textAlign : "left"}}>Transformer cạnh tranh, khả năng khái quát mạnh mẽ</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DINOv2</strong></td>
        <td style={{textAlign : "left"}}>Rừng ngẫu nhiên (100)</td>
        <td style={{textAlign : "left"}}>0.88</td>
        <td style={{textAlign : "left"}}>0.89</td>
        <td style={{textAlign : "left"}}>0.88</td>
        <td style={{textAlign : "left"}}>Kết quả rất ổn định</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>EfficientNet</strong></td>
        <td style={{textAlign : "left"}}>Hồi quy Logistic</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>Cơ sở tốt nhất dựa trên CNN</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DeiT</strong></td>
        <td style={{textAlign : "left"}}>Hồi quy Logistic</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>0.85</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>Ổn định nhưng hơi yếu hơn so với DINOv2/Swin</td>
        </tr>
        </tbody>
        </table>
        </section>

        </>
    )
}
