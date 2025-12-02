import { Header } from "../header"
import Member from "../member"

export default function BTL2VN(){
    return (
    <>
    <Header title="BTL2 - Học máy với dữ liệu văn bản (text data)" subs={[]} />
    <Member />

    <section className="section">
    <h2 className="section-title">Dataset</h2>
    <p>Bộ dữ liệu bao gồm hơn 10k bài thơ được lấy từ trang web của Poetry Foundation. Bao gồm 5 thể loại:</p>
    <ul>
    <li>Tự nhiên (Nature)</li>
    <li>Mĩ thuật và Khoa học (Art &amp; Sciences)</li>
    <li>Tình cảm (Love)</li>
    <li>Các mối quan hệ (Relationships)</li>
    <li>Tôn giáo (Religion)</li>
    </ul>
    <p>Dữ liệu này được lấy tại <a href="https://www.kaggle.com/datasets/djdonpablo/poem-classification-dataset">kaggle</a>.</p>
    </section>

    <section className="section">
    <h2 className="section-title">Pipeline Học Máy Truyền Thống</h2>
    <h3><em>Khám phá dữ liệu (EDA)</em></h3>
    <h4><em>Thông tin chung</em></h4>
    <p>Bộ dữ liệu có 10064 entries, với 2 cột đặc trưng: poem và topic</p>
    <p>Không có entries rỗng</p>
    <p>Không có giá trị trùng lặp.</p>

    <h4><em>Phân phối dữ liệu</em></h4>
    <p><strong>Tóm tắt:</strong></p>
    <ul>
    <li>Bộ dữ liệu được phân bố khá đều</li>
    <li>Religion là thể loại thấp nhất với nature là cao nhất lên tới gần một phần tư</li>
    </ul>
    <img src="./plots/class.png" alt="Phân phối thể loại" />

    <p>Biểu đồ phân phối độ dài bài thơ (tính bằng số từ):</p>
    <img src="./plots/word_distribution.png" alt="Phân phối độ dài bài thơ" />
    <p>Kết luận:</p>
    <ul>
    <li>Dữ liệu rất cân bằng.</li>
    <li>Hầu hết tất cả các bài thơ trong bộ dữ liệu dài 1-1000 từ.</li>
    </ul>

    <p>Biểu đồ tần số từ trên toàn bộ bộ dữ liệu:</p>
    <img src="./plots/word_frequency.png" alt="Tần số từ" />
    <p>Kết luận:</p>
    <ul>
    <li>&quot;one&quot;, &quot;will&quot;, &quot;now&quot; và &quot;love&quot; là những từ có tần số rất cao</li>
    <li>Đường cong phân phối rất giống với đường cong phân phối từ thực tế của tiếng Anh nói chung</li>
    </ul>

    <p>Tạo word cloud:</p>
    <img src="./plots/wordcloud.png" alt="Word cloud" />
    <p>Phân tích N-grams:</p>
    <p>Kết luận:</p>
    <ul>
    <li>N-grams được thiết lập để chạy từ 2-4, nhưng chỉ nhặt được 2 từ tri-grams, có nghĩa là chúng rất phổ biến, vượt trội hơn các 3-grams hoặc 4-grams khác</li>
    <li>Có những từ Latin trong số các 2-grams phổ biến nhất</li>
    <li>&quot;new york&quot; là 2-gram vị trí phổ biến nhất</li>
    </ul>

    <h3><em>Tiền xử lý</em></h3>
    <p>Không có entries rỗng và dữ liệu rất cân bằng nên không cần tiền xử lý</p>

    <h3>Huấn luyện và kiểm thử các mô hình</h3>
    <p><strong>Các mô hình được sử dụng:</strong></p>
    <ul>
    <li>Hồi quy Logistic</li>
    <li>SVM (Máy Vector Hỗ trợ)</li>
    <li>Naive Bayes</li>
    <li>BERT</li>
    </ul>
    <p>BERT là một mô hình phân loại văn bản hiện đại sử dụng transformers.</p>

    <h3><em>Kết quả</em></h3>
    <h4>Hiệu suất của các mô hình</h4>
    <p><strong>Tóm tắt:</strong></p>
        <div className="confusion-matrix">
            <div className="matrix-block center card">
                <img src="./plots/logistic2.png" alt="Logistic Regression confusion matrix" />
                <div className="matrix-title title">Confusion matrix của Hồi quy Logistic</div>
            </div>
            <div className="matrix-block center card">
                <img src="./plots/SVM.png" alt="SVM confusion matrix" />
                <div className="matrix-title title">Confusion matrix của SVM</div>
            </div>
            <div className="matrix-block center card">
                <img src="./plots/NaiveBayes.png" alt="Naive Bayes confusion matrix" />
                <div className="matrix-title title">Confusion matrix của Naive Bayes</div>
            </div>
            <div className="matrix-block center card">
                <img src="./plots/BERT.png" alt="BERT confusion matrix" />
                <div className="matrix-title title">Confusion matrix của BERT</div>
            </div>
        </div>
    <ul>
    <li><p>Hồi quy Logistic và SVM đều đạt độ chính xác khoảng 50%, điều này bình thường và khá cao cho phân loại văn bản mà không cần nhúng bối cảnh sâu. Có thể xuất phát từ các mẫu dựa trên từ khóa từ vector đầu vào TF-IDF.</p>
    </li>
    <li><p>Naive Bayes hoạt động rất kém. Điều này có thể hiểu được do giả định độc lập có điều kiện giữa các lớp bị vi phạm trong bối cảnh thơ ca.</p>
    </li>
    <li><p>Mặc dù là mô hình dựa trên transformer. Độ chính xác của BERT không tăng cao hơn nhiều so với các mô hình khác (ví dụ: lấy Hồi quy Logistic làm so sánh). Tuy nhiên, độ chính xác cho từng lớp tăng lên, đặc biệt là các bài thơ &quot;relationships&quot;.</p>
    </li>
    <li><p>Không có mô hình vượt trội hơn ngưỡng 50%, điều này cho thấy nhiệm vụ này rất khó, có thể do các danh mục trùng lặp hoặc tính ngẫu nhiên nội tại cao giữa những người dán nhãn các bài thơ.</p>
    </li>
    <li><p>Hồi quy Logistic là một baseline vững chắc cho bộ dữ liệu này.</p>
    </li>
    <li><p>BERT hoạt động kém hơn so với dự kiến, có thể do dữ liệu không đủ hoặc thiếu pre-training cụ thể về ngữ nghĩa.</p>
    </li>
    </ul>

    <h4>Sự khác biệt giữa các chủ đề</h4>
    <ul>
    <li><strong>Nature</strong>: Liên tục là một trong những lớp dễ nhất để phân loại (Recall cao nhất).</li>
    <li><strong>Relationships</strong>: Khó cho các mô hình cổ điển phân loại, nhưng BERT tăng đáng kể recall (0.73). Sự hiểu biết theo ngữ cảnh/ngữ nghĩa giúp ích ở đây.</li>
    <li><strong>Religion</strong>: Khó phân loại một cách vừa phải trên tất cả các mô hình; có xu hướng nhầm lẫn với &quot;arts&amp;sciences&quot; hoặc &quot;love&quot;.</li>
    <li><strong>Love</strong>: Hiệu suất khá ổn định trên tất cả các mô hình (khoảng 0.5 f1).</li>
    <li><strong>Arts &amp; Sciences</strong>: Khác nhau. Hồi quy Logistic hoạt động tốt nhưng giảm trên BERT — có khả năng do jargon trừu tượng hoặc ngách hơn.</li>
    </ul>

    </section>
    </>
    )
}
