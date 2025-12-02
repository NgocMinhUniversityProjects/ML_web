import React from 'react';
import './style.css';
import { Code, CodeBright } from '../code';
import { Header } from '../header';
import Member from '../member';
import Visits from '../visits';

const PAGE_TITLE = 'Machine learning - MR report : HMM - weather prediction and POS labeling';

const MRPage: React.FC = () => {
  return (
    <div className="main-page">
      <div className="container">
        <Header title={PAGE_TITLE} subs = {["BTL ML - MR", "Đề tài : HMM - Hidden Markov Model"]}></Header>
        <Member/>

        <section className="section title" aria-labelledby="task">
          <h2 id="task" className="section-title">Nội dung</h2>
          <div className="muted-box">
            <p className="note">Nội dung phần mở rộng này bao gồm:</p>
            <p className="note">+ Implement giải thuật Baum-welch</p>
            <p className="note">+ Implement giải thuật Viterbi</p>
            <p className="note">+ Visualize HMM model</p>
            <p className="note">+ Ứng dụng HMM 1 : Dự báo thời tiết</p>
            <p className="note">+ Ứng dụng HMM 2 : POS labeling</p>
          </div>
        </section>

        <Visits 
          github="https://github.com/Thien-lee-44/BTL_ML251" 
          collab="https://colab.research.google.com/github/Thien-lee-44/BTL_ML251/blob/main/MR/notebooks/MR.ipynb"
        />
        
        <section className="section">

          <h3>1. Thuật toán Forward</h3>
          <p>Thuật toán Forward được sử dụng để tính xác suất của một chuỗi quan sát P(O | <span className="formula-inline">λ</span>), với mô hình <span className="formula-inline">λ = (A, B, π)</span>.</p>
          <ul>
            <li><strong>Khởi tạo:</strong> <code className="formula-inline">{"α₁(i) = π_i · b_i(O₁)"}</code></li>
            <li><strong>Truy hồi:</strong> <code className="formula-inline">{"αₜ₊₁(j) = [Σ_{i=1}^N αₜ(i) · a_{ij}] · b_j(O_{t+1})"}</code></li>
            <li><strong>Kết thúc:</strong> <code className="formula-inline">{"P(O | λ) = Σ_{i=1}^N α_T(i)"}</code></li>
          </ul>

          <CodeBright content='
          def forward(obs, A, B, pi):
            N = A.shape[0]
            T = len(obs)
            alpha = np.zeros((T, N))
            alpha[0, :] = pi * B[:, obs[0]]
            for t in range(1, T):
                for j in range(N):
                    alpha[t, j] = np.sum(alpha[t-1, :] * A[:, j]) * B[j, obs[t]]
            return np.sum(alpha[-1, :]), alpha'
          />

          <h3>2. Thuật toán Backward</h3>
          <p>Thuật toán Backward tính biến <span className="formula-inline">βₜ(i)</span> là xác suất của chuỗi quan sát từ t+1 đến T, cho biết trạng thái tại t là S_i. Nó thường kết hợp với Forward trong Baum-Welch.</p>
          <ul>
            <li><strong>Khởi tạo:</strong> <code className="formula-inline">β_T(i) = 1</code></li>
            <li><strong>Truy hồi:</strong> <code className="formula-inline">{"βₜ(i) = Σ_{j=1}^N a_{ij} · b_j(O_{t+1}) · β_{t+1}(j)"}</code></li>
          </ul>

          <CodeBright content='
          def backward(obs, A, B):
            N = A.shape[0]
            T = len(obs)
            beta = np.zeros((T, N))
            beta[T-1, :] = 1
            for t in range(T-2, -1, -1):
                for i in range(N):
                    beta[t, i] = np.sum(A[i, :] * B[:, obs[t+1]] * beta[t+1, :])

            return beta'/>

          <h3>3. Thuật toán Baum-Welch</h3>
          <p>Baum-Welch (Forward-Backward) là bản EM để huấn luyện HMM từ quan sát O, ước lượng <span className="formula-inline">λ = (A, B, π)</span>.</p>
          <ol>
            <li><strong>E-step:</strong> Tính <span className="formula-inline">γₜ(i)</span> và <span className="formula-inline">ξₜ(i,j)</span> từ các biến <span className="formula-inline">α</span> và <span className="formula-inline">β</span>.</li>
            <li><strong>M-step:</strong> Cập nhật <span className="formula-inline">π, A, B</span> dựa trên các kỳ vọng.</li>
          </ol>

          <CodeBright content='# obs : short for observation sequence
# N : number of hidden states
# M : number of possible symbols

def baum_welch(obs, N, M, n_iter=100):
    T = len(obs)
    A = np.random.dirichlet(np.ones(N), size=N)
    B = np.random.dirichlet(np.ones(M), size=N)
    pi = np.random.dirichlet(np.ones(N))
    for _ in range(n_iter):
        P,alpha=forward(obs,A,B,pi)
        beta = backward(obs, A, B)

        xi = np.zeros((T - 1, N, N))
        for t in range(T - 1):
            denom = (alpha[t][:, None] * A * B[:, obs[t + 1]] * beta[t + 1]).sum()
            xi[t] = (alpha[t][:, None] * A * B[:, obs[t + 1]] * beta[t + 1]) / denom
        gamma = xi.sum(axis=2)
        gamma = np.vstack([gamma, (alpha[-1] * beta[-1]) / P])

        pi = gamma[0]
        A = xi.sum(axis=0) / (gamma[:-1].sum(axis=0)[:, None])

        for k in range(M):
            B[:, k] = gamma[np.array(obs) == k].sum(axis=0)
        B = B / (gamma.sum(axis=0)[:, None])

    return A, B, pi # Guessed parameters'/>

          <h3>4. Thuật toán Viterbi</h3>
          <p>Viterbi tìm chuỗi trạng thái ẩn Q có xác suất lớn nhất (max-likelihood path). Thuật toán dùng quy hoạch động qua các biến <span className="formula-inline">δₜ(i)</span> và backpointer <span className="formula-inline">ψₜ(i)</span>.</p>

          <CodeBright content='# obs : short for observation sequence
# A : transition probability matrix N x N
# B : state emission probability matrix N x M
# pi : initial distribution

def viterbi(obs, A, B, pi):
    N = A.shape[0]
    T = len(obs)
    delta = np.zeros((T, N)) # Max probability array for any sequence to end in state index i
    psi = np.zeros((T, N), dtype=int) # argmax back pointer

    delta[0, :] = pi * B[:, obs[0]]

    for t in range(1, T):
        for j in range(N):
            seq_probs = delta[t-1, :] * A[:, j]
            psi[t, j] = np.argmax(seq_probs)
            delta[t, j] = np.max(seq_probs) * B[j, obs[t]]

    states = np.zeros(T, dtype=int)
    states[-1] = np.argmax(delta[-1, :])
    for t in range(T-2, -1, -1):
        states[t] = psi[t+1, states[t+1]]

    return states, delta, psi'/>

          <h3>5. Huấn luyện không giám sát — Ứng dụng dự đoán thời tiết</h3>
          <p>{`Ứng dụng dùng Baum-Welch để học tham số từ chuỗi quan sát thời tiết (ví dụ: 0=Sunny,1=Cloudy,2=Rainy). Sau khi học, ta có thể dùng phân phối trạng thái để sinh dự đoán ngẫu nhiên hoặc chọn quan sát có xác suất cao nhất.`}</p>
          <p><strong>Lưu ý</strong>: trong notebook nhóm dùng N=50 (ước đoán sơ bộ cho số trạng thái ẩn) và thử cả chế độ ngẫu nhiên (random=True) và không ngẫu nhiên.</p>

          <h3>6. Huấn luyện có giám sát — Phân loại từ (POS tagging)</h3>
          <p>Khi có dữ liệu đã gán nhãn, ta có thể ước lượng trực tiếp <span className="formula-inline">π, A, B</span> bằng phương pháp đếm tần suất trên tập huấn luyện rồi chuẩn hoá.</p>
          <p>Quy trình tóm tắt: tải Treebank (universal_tagset), chia train/test, xây vocab và mapping, tính ma trận A, B, <span className="formula-inline">π</span> bằng đếm và chuẩn hoá, sau đó dùng Viterbi để gán nhãn trên tập kiểm thử.</p>

          <h3>Nhận xét & đánh giá</h3>
          <p><strong>Nhận xét:</strong></p>
          <ul>
            <li>{`HMM với Baum-Welch có thể học xu hướng thời tiết ngắn hạn và sinh kịch bản dự đoán hợp lý.`}</li>
            <li>{`Với dự đoán không ngẫu nhiên, mô hình có khuynh hướng hội tụ vào trạng thái lặp lại, phản ánh đặc tính chu kỳ của dữ liệu.`}</li>
            <li>{`Trong bài toán POS tagging, HMM cổ điển vẫn đem lại kết quả tốt (~90% trong notebook) khi dữ liệu gán nhãn đủ lớn.`}</li>
          </ul>

          <h3>Ưu điểm & hạn chế</h3>
          <p><strong>Ưu điểm:</strong></p>
          <ul>
            <li>Không cần tài nguyên tính toán lớn, dễ triển khai và giải thích.</li>
            <li>Thích hợp cho các tác vụ chuỗi cơ bản như tagging, chunking.</li>
          </ul>
          <p><strong>Hạn chế:</strong></p>
          <ul>
            <li>{`Khó xử lý ngữ cảnh dài do tính Markov bậc 1.`}</li>
            <li>{`Hiệu suất kém với nhãn hiếm hoặc bối cảnh phức tạp; không bắt được ngữ nghĩa sâu như mô hình hiện đại.`}</li>
          </ul>

          <h3>7. Kết luận chung</h3>
          <p>{`Notebook trình bày cài đặt và thí nghiệm HMM cho cả bài toán không giám sát (dự đoán thời tiết) và có giám sát (POS tagging). Nhóm đã hiện thực các thuật toán Forward, Backward, Baum-Welch và Viterbi, và trình bày kết quả thực nghiệm với các đánh giá rút ra.`}</p>
        </section>
          
        <section className='section'>
          <h2 id="tests1" className="section-title">Visualize 1 : Plot probability trong baum-welch</h2>
          <p>Input : Dãy quan sát random</p>
          <p>Expect : Probability tăng dần, không giảm</p>
          <div className='center'>
            <div className='image img1'></div>
          </div>
        </section>

        <section className='section'>
          <h2 id="tests1" className="section-title">Visualize 2 : View test HMM, so với kết quả của Baum-welch</h2>
          <p>Input : test HMM và Dãy quan sát có khả năng nhất của test HMM</p>
          <p>Expect : Kết quả của Viterbi không nhất thiết phải giống gốc nhưng max-likelihood observation giữa cả hai phải có độ tương quan cao</p>
          <div className='center'>
            <div className='image img2 wide-img'></div>
            <div className='image img3 wide-img'></div>
          </div>
          <p>Kết quả so Maximum-liklihood observation: cả hai hầu hết giống nhau, khác mỗi obs đầu tiên</p>
          <p>Obs cũ: [1, 1, 1, 1, ...] (HMM được chọn để max obs luôn là 1)</p>
          <p>Obs recover: [0, 1, 1, 1, ...]</p>
        </section>

        <section className="section" aria-labelledby="app1">
          <h2 id="app1" className="section-title">Application 1: Weather prediction</h2>
          <div className="two-column">
            <div>
              <h3>Code</h3>
              <CodeBright content='
              # 0 = clear / sunny
              # 1 = clouddy
              # 2 = rainny
              # Real weather for the past 2 weeks, each entries is 6 hours, entered at sep 29, 2025
              # Manually enteredd from https://www.timeanddate.com/weather/vietnam/ho-chi-minh/historic

              symbols = ["☀️", "⛅", "☔"]
              obs = [1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 2, 1, 1, 1, 1, 2, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 2, 2, 2, 2, 0, 2, 1, 1, 2, 1, 1, 0, 0, 0, 1, 2, 2, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 2]

              N = 100 # pure guess, 2 humidity level * 5 temperatures * 10
              M = 3
              A_arr, B_arr, pi_arr, prob_arr = baum_welch_scaled(obs, N, M, 100, True)

              A = A_arr[-1]
              B = B_arr[-1]
              pi = pi_arr[-1]
              '></CodeBright>
              <h3>Dữ liệu được lấy từ <a href="https://www.timeanddate.com/weather/vietnam/ho-chi-minh/historic">thời tiết tại thành phố Hồ Chí Minh, bắt đầu từ 29/11/2025</a></h3>
            </div>
            <div>
              <h3>Kết quả</h3>
              <CodeBright content="
              Random next sequences:
              ['☔', '⛅', '☀️', '☀️', '☀️', '⛅', '☔', '⛅', '⛅', '⛅']
              ['⛅', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '⛅']
              ['⛅', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '⛅']
              ['⛅', '⛅', '☀️', '☀️', '☀️', '☔', '☔', '⛅', '⛅', '⛅']
              ['☔', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '⛅']
              ['⛅', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '⛅']
              ['⛅', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '⛅']
              ['⛅', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '⛅']
              ['☔', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '⛅']
              ['⛅', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '☔', '⛅']

              Maximum likely next sequence
              ['⛅', '⛅', '☀️', '☀️', '☀️', '☔', '☔', '☔', '☔', '⛅', '⛅', '☔', '⛅', '☔', '☀️', '☀️', '☀️', '☔', '☔', '☔', '☔', '⛅', '☔', '⛅', '⛅', '☔', '☀️', '☀️', '☀️', '☀️', '☔', '☔', '⛅', '⛅', '⛅', '⛅', '⛅', '⛅', '☀️', '☀️', '☀️', '☔', '☔', '☔', '⛅', '⛅', '⛅', '⛅', '⛅', '⛅']
              "></CodeBright>
            </div>
          </div>
        </section>

        <section className='section flex-col'>
        <div>
          <p>Log probability của dãy quan sát input trong baum-welch:</p>
          <div className='section image img4'></div>
        </div>
        
        <div>
          <p>View HMM:</p>
          <div className='section image img5 wide-img'></div>
        </div>

        <div>
          <p>Output của Viterbi : Dãy most-likely state traveled của dãy quan sát input:</p>
          <div className='section image img6'></div>
        </div>
        </section>

        <section className="section" aria-labelledby="app2">
          <h2 id="app2" className="section-title">Application 2: POS labeling</h2>
          <h3>Dataset</h3>
          <p className="note">Nhóm dùng bộ Universal tagse của Treebank corpus cho Application này.</p>
          <div className="two-column">
            <div>
              <h3>Confusion matrix</h3>
              <div className='image img7'></div>
            </div>
            <div>
              <h3>Kết quả</h3>
              <Code id="__this" content="Total words: 20549
              Correct words: 18411
                            precision    recall  f1-score   support

                        .       0.96      1.00      0.98      2354
                      ADJ       0.79      0.70      0.75      1316
                      ADP       0.87      0.97      0.92      2028
                      ADV       0.86      0.70      0.77       634
                      CONJ       0.97      0.99      0.98       471
                      DET       0.78      0.96      0.86      1795
                      NOUN       0.93      0.89      0.91      5943
                      NUM       0.95      0.76      0.84       727
                      PRON       0.91      0.97      0.94       523
                      PRT       0.90      0.94      0.92       658
                      VERB       0.92      0.84      0.88      2740
                        X       0.90      0.93      0.91      1360

                  accuracy                           0.90     20549
                macro avg       0.89      0.89      0.89     20549
              weighted avg       0.90      0.90      0.89     20549
              "></Code>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MRPage;
