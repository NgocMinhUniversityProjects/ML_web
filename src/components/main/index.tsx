import { Header } from "../header";
import Member from "../member";
import Visits from "../visits";

export default function Main(){
    return (
        <div className="main-page">
            <div className="container">
                <Header title="ML report website" subs={[
                    "Website tổng hợp kết quả của nhóm trong các BTL môn ML"
                ]}/>

                <Member />


                <section>
                <h3 className="section-title">BTL1 : ML với dữ liệu bảng</h3>
                <p>Nhóm tìm hiểu và ứng dụng regression models cho một bộ dataset về feature của xe để predict giá cũ xe đó</p>
                <Visits 
                    github="https://github.com/Thien-lee-44/BTL_ML251/tree/main/BTL1" 
                    collab="https://colab.research.google.com/github/Thien-lee-44/BTL_ML251/blob/main/BTL1/notebook/MLP2_BTL1.ipynb"
                    page={["/btl1", "/btl1en"]}
                />
                </section>

                <section>
                <h3 className="section-title">BTL2 : ML với dữ liệu văn bản</h3>
                <p>Nhóm ứng dụng traditional ML pipeline và một model hiện đại (BERT - transformer) cho một bộ dữ liệu các bài thơ để predict topic của bài thơ đó.</p>
                <Visits 
                    github="https://github.com/Thien-lee-44/BTL_ML251/tree/main/BTL2" 
                    collab="https://colab.research.google.com/github/Thien-lee-44/BTL_ML251/blob/main/BTL2/notebooks/MLP2_BTL2.ipynb"
                    page={["/btl2", "/btl2en"]}
                />
                </section>

                <section>
                <h3 className="section-title">BTL3 : ML với dữ liệu ảnh</h3>
                <p>Nhóm ứng dụng pipeline feature extractor + classification head để classify một bộ dữ liệu về thời tiết</p>
                <Visits 
                    github="https://github.com/Thien-lee-44/BTL_ML251/tree/main/BTL3" 
                    collab="https://colab.research.google.com/github/Thien-lee-44/BTL_ML251/blob/main/BTL3/notebooks/MLP2_BTL3.ipynb"
                    page={["/btl3", "/btl3en"]}
                />
                </section>

                <section>
                <h3 className="section-title">BTL Mở rộng : implement HMM và một vài ứng dụng</h3>
                <p>Nhóm implement baum-welch vaf viterbi, sau đó dùng để ứng dụng cho 2 task : weather prediction và POS tagging</p>
                <Visits 
                    github="https://github.com/Thien-lee-44/BTL_ML251" 
                    collab="https://colab.research.google.com/github/Thien-lee-44/BTL_ML251/blob/main/MR/notebooks/MR.ipynb"
                    page="/mr"
                />
                </section>
           </div>
        </div>
    )
}