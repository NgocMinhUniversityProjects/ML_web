import { Header } from "../header"
import Member from "../member"

export default function BTL3(){
    return (
        <>
        <Header title="BTL1 - Học máy với data dạng bảng (tabular data)" subs={[]} />
        <Member />

        <section className="section">
        <h2 className="section-title">Dataset</h2>
        <p>Dataset includes 6862 weather images, Including 11 types:</p>
        <ul>
        <li>dew </li>
        <li>fogsmog </li>
        <li>frost </li>
        <li>glaze </li>
        <li>hail </li>
        <li>lightning </li>
        <li>rain </li>
        <li>rainbow </li>
        <li>rime </li>
        <li>sandstorm </li>
        <li>snow</li>
        </ul>
        <p>This dataset is available at <a href="https://www.kaggle.com/datasets/jehanbhathena/weather-dataset">kraggle</a>.</p>
        </section>

        <section className="section">
        <h2 className="section-title">Pipeline</h2>
        <p>Each image go through a feature extractor before a classical classifier head.</p>
        <p>The extracted features can be found in <code>./features</code> for all feature exctractors innvolved. </p>
        </section>

        <section className="section">
        <h2 className="section-title">Feature Extractors</h2>
        <table>
        <thead>
        <tr>
        <th style={{textAlign : "left"}}>Model</th>
        <th style={{textAlign : "center"}}>Feature Dimension</th>
        <th style={{textAlign : "left"}}>Description</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td style={{textAlign : "left"}}><strong>EfficientNet</strong></td>
        <td style={{textAlign : "center"}}>1,536</td>
        <td style={{textAlign : "left"}}>CNN-based, strong baseline for visual features</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DINOv2</strong></td>
        <td style={{textAlign : "center"}}>384</td>
        <td style={{textAlign : "left"}}>Self-supervised ViT, highly semantic features</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>Swin Transformer</strong></td>
        <td style={{textAlign : "center"}}>768</td>
        <td style={{textAlign : "left"}}>Hierarchical transformer, good spatial understanding</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DeiT</strong></td>
        <td style={{textAlign : "center"}}>384</td>
        <td style={{textAlign : "left"}}>Data-efficient Vision Transformer</td>
        </tr>
        </tbody>
        </table>
        </section>

        <section className="section">
        <h2 className="section-title">Classifier</h2>
        <p>Each extractor was evaluated with three classical classifiers:</p>
        <ul>
        <li><p>SVM (Support Vector Machine)</p>
        </li>
        <li><p>Logistic Regression</p>
        </li>
        <li><p>Random Forest (n=50 and n=100)</p>
        </li>
        </ul>
        </section>

        <section className="section">
        <h2 className="section-title">Accuracy Comparison of results</h2>
        <table>
        <thead>
        <tr>
        <th style={{textAlign : "left"}}>Feature Extractor</th>
        <th style={{textAlign : "center"}}>SVM</th>
        <th style={{textAlign : "center"}}>Logistic Regression</th>
        <th style={{textAlign : "center"}}>Random Forest (k = 50)</th>
        <th style={{textAlign : "center"}}>Random Forest (k = 100)</th>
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
            <h3>Color Distribution by Class</h3>
            <p>Below are the color distribution plots for each weather class. These visualizations help reveal the dominant color profiles and variability within each class, which can be useful for feature engineering and understanding model performance.</p>
            <div className="color-dist-images">
                <img src="plots/color_dist_dew.png" alt="Color distribution for dew" />
                <img src="plots/color_dist_fog.png" alt="Color distribution for fogsmog" />
                <img src="plots/color_dist_frost.png" alt="Color distribution for frost" />
                <img src="plots/color_dist_glaze.png" alt="Color distribution for glaze" />
                <img src="plots/color_dist_hail.png" alt="Color distribution for hail" />
                <img src="plots/color_dist_lightning.png" alt="Color distribution for lightning" />
                <img src="plots/color_dist_rain.png" alt="Color distribution for rain" />
                <img src="plots/color_dist_rainbow.png" alt="Color distribution for rainbow" />
                <img src="plots/color_dist_rime.png" alt="Color distribution for rime" />
                <img src="plots/color_dist_sandstorm.png" alt="Color distribution for sandstorm" />
                <img src="plots/color_dist_snow.png" alt="Color distribution for snow" />
            </div>
            <p><strong>Conclusion:</strong> Each weather class exhibits distinct color patterns. For example, snow and frost are dominated by lighter tones, while sandstorm and rain have darker, earthier colors. These differences can be leveraged to improve classification accuracy and interpretability.</p>

        <section className="section">
        <h2 className="section-title">Best Performing Configuration</h2>
        <table>
        <thead>
        <tr>
        <th style={{textAlign : "left"}}>Extractor</th>
        <th style={{textAlign : "left"}}>Classifier</th>
        <th style={{textAlign : "left"}}>Accuracy</th>
        <th style={{textAlign : "left"}}>Macro F1</th>
        <th style={{textAlign : "left"}}>Weighted F1</th>
        <th style={{textAlign : "left"}}>Notes</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td style={{textAlign : "left"}}><strong>DINOv2</strong></td>
        <td style={{textAlign : "left"}}><strong>Logistic Regression</strong></td>
        <td style={{textAlign : "left"}}><strong>0.91</strong></td>
        <td style={{textAlign : "left"}}>0.92</td>
        <td style={{textAlign : "left"}}>0.91</td>
        <td style={{textAlign : "left"}}>Excellent balance of recall &amp; precision across all classes</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>Swin</strong></td>
        <td style={{textAlign : "left"}}>Logistic Regression</td>
        <td style={{textAlign : "left"}}>0.90</td>
        <td style={{textAlign : "left"}}>0.90</td>
        <td style={{textAlign : "left"}}>0.90</td>
        <td style={{textAlign : "left"}}>Competitive transformer, strong generalization</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DINOv2</strong></td>
        <td style={{textAlign : "left"}}>Random Forest (100)</td>
        <td style={{textAlign : "left"}}>0.88</td>
        <td style={{textAlign : "left"}}>0.89</td>
        <td style={{textAlign : "left"}}>0.88</td>
        <td style={{textAlign : "left"}}>Very stable results</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>EfficientNet</strong></td>
        <td style={{textAlign : "left"}}>Logistic Regression</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>Best CNN-based baseline</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DeiT</strong></td>
        <td style={{textAlign : "left"}}>Logistic Regression</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>0.85</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>Consistent but slightly weaker than DINOv2/Swin</td>
        </tr>
        </tbody>
        </table>
        </section>

        <section className="section">
        <h2 className="section-title">Notes about the performance</h2>
        <h3 id="cnn-extractor-efficientnet-">CNN Extractor (EfficientNet)</h3>
        <ol>
        <li><p>EfficientNet provides solid baseline results.</p>
        </li>
        <li><p>The model performs best with Logistic Regression.</p>
        </li>
        <li><p>The model have slightly lower accuracy than Transformer-based extractors, reflecting the representational advantage of ViT-style (Vision Transformer) features.</p>
        </li>
        </ol>
        <h3 id="transformer-based-extractors-dinov2-swin-deit-">Transformer-Based Extractors (DINOv2, Swin, DeiT)</h3>
        <ol>
        <li><p><strong>DINOv2</strong>: Shows the best overall performance, benefiting from strong semantic self-supervised embeddings.</p>
        </li>
        <li><p><strong>Swin</strong>: Performs very closely to <strong>DINOv2</strong>, slightly behind in macro F1 but strong in consistent class recall.</p>
        </li>
        <li><p><strong>DeiT</strong>: Offers competitive results with smaller feature vectors, suggesting better efficiency for moderate datasets.</p>
        </li>
        </ol>
        <h3 id="random-forests">Random Forests</h3>
        <ul>
        <li><p>Random forests accuracy improves modestly from 50 → 100 estimators (which may indicates we have not hit the &quot;dilution&quot; threshold yet). But remains ~10% lower than SVM or Logistic Regression on average.</p>
        </li>
        <li><p>Random forests tends to have higher recall for frequent classes - i.e more representation in the data (e.g., rime, fogsmog) but gradually lower precision for smaller classes (snow, rainbow).</p>
        </li>
        </ul>
        <h3 id="overall-notes-">Overall notes:</h3>
        <ul>
        <li><p>DINOv2 + Logistic Regression head gives the highest accuracy (91%) and macro F1 (0.92).</p>
        </li>
        <li><p>Swin + Logistic Regression head is a very close second (90% accuracy). More test data is required to indicate which one ended up generalized the data better.</p>
        </li>
        <li><p>Random Forest models are less effective for these feature dimensions. Which may indicate normal splitting based question strategy do not capture the intricacies of the higher-dimensional embedding so well.</p>
        </li>
        <li><p>SVM and Logistic Regression handle high-dimensional embeddings efficiently and generalize better. Logistic Regression is especially note-worthy since it performs well inndicates the data becomes linear in this new high dimension.</p>
        </li>
        <li><p>Transformer-based features outperform CNN-based ones for diverse visual weather conditions. This highlighting the power of self-supervised and hierarchical attention mechanisms to embed the data for this task - classifying whether phenomenons.</p>
        </li>
        </ul>
        </section>

        <section className="section">
        <h2 className="section-title">Summary of top 5 Feature extractor + Head Results</h2>
        <table>
        <thead>
        <tr>
        <th style={{textAlign : "left"}}>Extractor</th>
        <th style={{textAlign : "left"}}>Classifier</th>
        <th style={{textAlign : "left"}}>Accuracy</th>
        <th style={{textAlign : "left"}}>Macro F1</th>
        <th style={{textAlign : "left"}}>Weighted F1</th>
        <th style={{textAlign : "left"}}>Notes</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td style={{textAlign : "left"}}><strong>DINOv2</strong></td>
        <td style={{textAlign : "left"}}><strong>Logistic Regression</strong></td>
        <td style={{textAlign : "left"}}><strong>0.91</strong></td>
        <td style={{textAlign : "left"}}>0.92</td>
        <td style={{textAlign : "left"}}>0.91</td>
        <td style={{textAlign : "left"}}>Excellent balance of recall &amp; precision across all classes</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>Swin</strong></td>
        <td style={{textAlign : "left"}}>Logistic Regression</td>
        <td style={{textAlign : "left"}}>0.90</td>
        <td style={{textAlign : "left"}}>0.90</td>
        <td style={{textAlign : "left"}}>0.90</td>
        <td style={{textAlign : "left"}}>Competitive transformer, strong generalization</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DINOv2</strong></td>
        <td style={{textAlign : "left"}}>Random Forest (100)</td>
        <td style={{textAlign : "left"}}>0.88</td>
        <td style={{textAlign : "left"}}>0.89</td>
        <td style={{textAlign : "left"}}>0.88</td>
        <td style={{textAlign : "left"}}>Very stable results</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>EfficientNet</strong></td>
        <td style={{textAlign : "left"}}>Logistic Regression</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>Best CNN-based baseline</td>
        </tr>
        <tr>
        <td style={{textAlign : "left"}}><strong>DeiT</strong></td>
        <td style={{textAlign : "left"}}>Logistic Regression</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>0.85</td>
        <td style={{textAlign : "left"}}>0.84</td>
        <td style={{textAlign : "left"}}>Consistent but slightly weaker than DINOv2/Swin</td>
        </tr>
        </tbody>
        </table>
        </section>
        </>
    )
}