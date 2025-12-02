import { Header } from "../header"
import Member from "../member"

export default function BTL2(){
    const top_n = <span className="hljs-number">50</span>

    return (
    <>
    <Header title="BTL1 - Học máy với data dạng bảng (tabular data)" subs={[]} />
    <Member />

    <section className="section">
    <h2 className="section-title">Dataset</h2>
    <p>Dataset includes 10k poems, spread across 5 topics:</p>
    <ul>
    <li>Nature</li>
    <li>Art &amp; Sciences</li>
    <li>Love</li>
    <li>Relationships</li>
    <li>Religion</li>
    </ul>
    <p>Dữ liệu này được lấy tại <a href="https://www.kaggle.com/datasets/djdonpablo/poem-classification-dataset">kraggle</a>.</p>
    </section>

    <section className="section">
    <h2 className="section-title">Traditional ML Pipeline</h2>
    <h3 id="-eda-"><em>EDA</em></h3>
    <h4 id="-general-info-"><em>General info</em></h4>
    <p>The dataset has 10064 entries, with 2 feature collumns: poem and topic</p>
    <pre><code className="lang-python"><span className="hljs-selector-tag">df</span><span className="hljs-selector-class">.info</span>()
    </code></pre>
    <pre><code>RangeIndex:<span className="hljs-number"> 10064 </span>entries,<span className="hljs-number"> 0 </span>to 11913
    RangeIndex:<span className="hljs-number"> 10064 </span>entries,<span className="hljs-number"> 0 </span>to 10063
    Data columns (total<span className="hljs-number"> 3 </span>columns):
    <span className="hljs-comment">#   Column      Non-Null Count  Dtype </span>
    ---  ------      --------------  ----- 
    <span className="hljs-number"> 0 </span>  unnamed:_0 <span className="hljs-number"> 10064 </span>non-null  int64 
    <span className="hljs-number"> 1 </span>  poem       <span className="hljs-number"> 10064 </span>non-null  object
    <span className="hljs-number"> 2 </span>  topic      <span className="hljs-number"> 10064 </span>non-null  object
    dtypes: int64(1), object(2)
    </code></pre><p>There are no null entries</p>
    <pre><code className="lang-python">duplicate_rows_df = df[df.duplicated()]
    <span className="hljs-function"><span className="hljs-title">print</span><span className="hljs-params">(<span className="hljs-string">"number of duplicate rows: "</span>, duplicate_rows_df.shape)</span></span>
    </code></pre>
    <p>This code yields no duplicated values.</p>
    <h4 id="-data-distribution-"><em>Data distribution</em></h4>
    <pre><code className="lang-python"><span className="hljs-attr">topic_percent</span> = df[<span className="hljs-string">'topic'</span>].value_counts(normalize=<span className="hljs-literal">True</span>) * <span className="hljs-number">100</span>
    </code></pre>
    <p>topic
    nature           24.135533
    arts&amp;sciences    21.691176
    love             20.687599
    relationships    17.955087
    religion         15.530604</p>
    <p><img src="./plots/class.png" alt="" /></p>
    <p>Summary:</p>
    <ul>
    <li>The dataset is fairly evenly distributed</li>
    <li>Religion is the lowest with nature being the highest up to nearly a quarter</li>
    </ul>
    <p>Graphing the distribution of poems&#39; word counts: </p>
    <pre><code className="lang-python">df[<span className="hljs-string">"word_count"</span>] = df[<span className="hljs-string">"poem"</span>]<span className="hljs-selector-class">.str</span><span className="hljs-selector-class">.split</span>()<span className="hljs-selector-class">.str</span><span className="hljs-selector-class">.len</span>()
    plt.hist(df[<span className="hljs-string">"word_count"</span>], bins=<span className="hljs-number">10</span>)
    plt.title(<span className="hljs-string">"Distribution of Poem's Lengths (in word count)"</span>)
    plt.xlabel(<span className="hljs-string">"Number of words"</span>)
    plt.ylabel(<span className="hljs-string">"Frequency"</span>)
    plt.show()
    </code></pre>
    <p><img src="./plots/word_distribution.png" alt="" /></p>
    <p>The conclusions are:</p>
    <ul>
    <li>The data is very balanced.</li>
    <li>Almost all poems in the dataset is 1-1000 words long.</li>
    </ul>
    <p>Graphing word frequencies across the entire dataset:</p>
    <pre><code className="lang-python">all_poems = <span className="hljs-string">" "</span>.join(df[<span className="hljs-string">"poem"</span>]).<span className="hljs-keyword">split</span>()
    word_counter = Counter(all_poems)
    word_freq = pd.DataFrame(
        word_counter.items(),
        columns=[<span className="hljs-string">"word"</span>, <span className="hljs-string">"count"</span>]
    ).sort_values(by=<span className="hljs-string">"count"</span>, ascending=False)

    <span className="hljs-keyword">print</span>(word_freq.head(<span className="hljs-number">10</span>))

    plt.figure(figsize=(<span className="hljs-number">10</span>,<span className="hljs-number">6</span>))
    plt.bar(word_fre<span className="hljs-string">q["word"]</span>.head(top_n), word_fre<span className="hljs-string">q["count"]</span>.head(top_n))
    plt.title(f<span className="hljs-string">"Top {top_n} Most Frequent Words"</span>)
    plt.xlabel(<span className="hljs-string">"Word"</span>)
    plt.ylabel(<span className="hljs-string">"Frequency"</span>)
    plt.xticks(rotation=<span className="hljs-number">45</span>)
    plt.show()
    </code></pre>
    <pre><code>      word  count
    <span className="hljs-number">42</span>     one   <span className="hljs-number">9394</span>
    <span className="hljs-number">182</span>   will   <span className="hljs-number">6382</span>
    <span className="hljs-number">276</span>    now   <span className="hljs-number">5809</span>
    <span className="hljs-number">217</span>   love   <span className="hljs-number">5285</span>
    <span className="hljs-number">194</span>     us   <span className="hljs-number">5129</span>
    <span className="hljs-number">245</span>   time   <span className="hljs-number">4152</span>
    <span className="hljs-number">89</span>    know   <span className="hljs-number">4107</span>
    <span className="hljs-number">37</span>    back   <span className="hljs-number">4081</span>
    <span className="hljs-number">227</span>    see   <span className="hljs-number">4058</span>
    <span className="hljs-number">119</span>  still   <span className="hljs-number">3770</span>
    </code></pre><p><img src="./plots/word_frequency.png" alt=""/></p>
    <p>Conclusion:</p>
    <ul>
    <li>&quot;one&quot;, &quot;will&quot;, &quot;now&quot; and &quot;love&quot; is very highly saturated</li>
    <li>The distrubution curve is very similar to the actual word distribution curve for English as a whole</li>
    </ul>
    <p>Word cloud generation:</p>
    <pre><code className="lang-python">wc = WordCloud(<span className="hljs-built_in">width</span>=<span className="hljs-number">800</span>, <span className="hljs-built_in">height</span>=<span className="hljs-number">400</span>,
                <span className="hljs-built_in">background_color</span>=<span className="hljs-string">"white"</span>,
                stopwords=set(STOPWORDS),
                colormap=<span className="hljs-string">"viridis"</span>).generate(<span className="hljs-string">" "</span>.<span className="hljs-built_in">join</span>(all_poems))

    plt.figure(figsize=(<span className="hljs-number">12</span>,<span className="hljs-number">6</span>))
    plt.imshow(wc, interpolation=<span className="hljs-string">"bilinear"</span>)
    plt.axis(<span className="hljs-string">"off"</span>)
    plt.<span className="hljs-built_in">title</span>(<span className="hljs-string">"Word Cloud of Poem's Words"</span>)
    plt.<span className="hljs-built_in">show</span>()
    </code></pre>
    <p><img src="./plots/wordcloud.png" alt=""/></p>
    <p>N-grams analysis:</p>
    <pre><code className="lang-python"><span className="hljs-attr">vectorizer</span> = CountVectorizer(<span className="hljs-attr">ngram_range=(2,4),</span> <span className="hljs-attr">stop_words</span> = <span className="hljs-string">"english"</span>) <span className="hljs-comment"># data contains latin / archaic english, but just english for now to avoid so many the</span>
    <span className="hljs-attr">X</span> = vectorizer.fit_transform(df[<span className="hljs-string">"poem"</span>])
    <span className="hljs-attr">ngram_freq</span> = X.sum(<span className="hljs-attr">axis=0).A1</span>
    <span className="hljs-attr">ngrams</span> = vectorizer.get_feature_names_out()
    <span className="hljs-attr">ngram_df</span> = pd.DataFrame(<span className="hljs-string">"ngram"</span>:ngrams <span className="hljs-string">"count"</span>: ngram_freq)
    <span className="hljs-attr">ngram_df</span> = ngram_df.sort_values(<span className="hljs-attr">by="count",</span> <span className="hljs-attr">ascending=False)</span>

    print(ngram_df.head(<span className="hljs-number">20</span>))
    </code></pre>
    <pre><code>               ngram  count
    <span className="hljs-number">813212</span>     dont know    <span className="hljs-number">404</span>
    <span className="hljs-number">3249424</span>     thou art    <span className="hljs-number">227</span>
    <span className="hljs-number">3716710</span>    years ago    <span className="hljs-number">217</span>
    <span className="hljs-number">2152037</span>     new york    <span className="hljs-number">191</span>
    <span className="hljs-number">1897086</span>    love love    <span className="hljs-number">154</span>
    <span className="hljs-number">1019288</span>     far away    <span className="hljs-number">151</span>
    <span className="hljs-number">2214047</span>      old man    <span className="hljs-number">150</span>
    <span className="hljs-number">3251468</span>    thou hast    <span className="hljs-number">146</span>
    <span className="hljs-number">816006</span>     dont want    <span className="hljs-number">143</span>
    <span className="hljs-number">765945</span>    didnt know    <span className="hljs-number">140</span>
    <span className="hljs-number">1860713</span>    long time    <span className="hljs-number">134</span>
    <span className="hljs-number">694849</span>       day day    <span className="hljs-number">130</span>
    <span className="hljs-number">1854598</span>     long ago    <span className="hljs-number">129</span>
    <span className="hljs-number">698314</span>     day night    <span className="hljs-number">121</span>
    <span className="hljs-number">1682753</span>    know know    <span className="hljs-number">111</span>
    <span className="hljs-number">3300318</span>    time time     <span className="hljs-number">95</span>
    <span className="hljs-number">1619961</span>     ive seen     <span className="hljs-number">91</span>
    <span className="hljs-number">3253476</span>   thou shalt     <span className="hljs-number">89</span>
    <span className="hljs-number">3718847</span>  years later     <span className="hljs-number">87</span>
    <span className="hljs-number">1363630</span>    hand hand     <span className="hljs-number">80</span>
    </code></pre><p>Conslusion:</p>
    <ul>
    <li>N-grams are set up to run from 2-4, but only pick up 2 words tri-grams, which means they are very popular, outweighing other 3-grams or 4-grams</li>
    <li>There are latin words among the most popular 2-grams</li>
    <li>&quot;new york&quot; is the most popular 2-gram of a location</li>
    </ul>
    <h3 id="-preprocessing-"><em>Preprocessing</em></h3>
    <p>There are no nulls and the data is very balanced so there is no pre-processing neccesary</p>
    <h3 id="train-and-test-models">Train and test models</h3>
    <p>Models used</p>
    <ul>
    <li>Logistic regression</li>
    <li>SVM (Support Vector Machine)</li>
    <li>Naive Bayes</li>
    <li>BERT</li>
    </ul>
    <p>With BERT being a modern text classification model using transformers.</p>
    <p>The model can be found in the folder <code>./features/BERT</code></p>
    <p>The folder&#39;s project structure is:</p>
    <pre><code>/features/<span className="hljs-type">BERT</span>
    |-&gt; <span className="hljs-class"><span className="hljs-keyword">data</span>.npy</span>
    |-&gt; label.npy
    |-&gt; label_encoder.pkl
    </code></pre><h3 id="-results-"><em>Results</em></h3>
    <h3 id="models-performances">Models&#39; performances</h3>
    <table>
    <thead>
    <tr>
    <th style={{textAlign : "left"}}>Model</th>
    <th style={{textAlign : "left"}}>Accuracy</th>
    <th style={{textAlign : "left"}}>Macro F1</th>
    <th style={{textAlign : "left"}}>Weighted F1</th>
    <th style={{textAlign : "left"}}>Comment</th>
    </tr>
    </thead>
    <tbody>
    <tr>
    <td style={{textAlign : "left"}}><strong>Logistic Regression</strong></td>
    <td style={{textAlign : "left"}}>0.51</td>
    <td style={{textAlign : "left"}}>0.50</td>
    <td style={{textAlign : "left"}}>0.51</td>
    <td style={{textAlign : "left"}}>Best traditional model, balanced across classes</td>
    </tr>
    <tr>
    <td style={{textAlign : "left"}}><strong>SVM</strong></td>
    <td style={{textAlign : "left"}}>0.50</td>
    <td style={{textAlign : "left"}}>0.50</td>
    <td style={{textAlign : "left"}}>0.50</td>
    <td style={{textAlign : "left"}}>Very similar to Logistic Regression, slightly less consistent</td>
    </tr>
    <tr>
    <td style={{textAlign : "left"}}><strong>Naive Bayes</strong></td>
    <td style={{textAlign : "left"}}>0.29</td>
    <td style={{textAlign : "left"}}>0.29</td>
    <td style={{textAlign : "left"}}>0.30</td>
    <td style={{textAlign : "left"}}>Performs poorly; unable to capture contextual nuances</td>
    </tr>
    <tr>
    <td style={{textAlign : "left"}}><strong>BERT</strong></td>
    <td style={{textAlign : "left"}}>0.50</td>
    <td style={{textAlign : "left"}}>0.50</td>
    <td style={{textAlign : "left"}}>0.51</td>
    <td style={{textAlign : "left"}}>Matches Logistic Regression overall, but with different class trade-offs</td>
    </tr>
    </tbody>
    </table>
        <p>The confusion matrices of these models:</p>
        <div className="confusion-matrix">
            <div className="matrix-block center card">
                <img src="./plots/logistic2.png" alt="Logistic Regression confusion matrix" />
                <div className="matrix-title title">Logistic Regression</div>
            </div>
            <div className="matrix-block center card">
                <img src="./plots/SVM.png" alt="SVM confusion matrix" />
                <div className="matrix-title title">SVM</div>
            </div>
            <div className="matrix-block center card">
                <img src="./plots/NaiveBayes.png" alt="Naive Bayes confusion matrix" />
                <div className="matrix-title title">Naive Bayes</div>
            </div>
            <div className="matrix-block center card">
                <img src="./plots/BERT.png" alt="BERT confusion matrix" />
                <div className="matrix-title title">BERT</div>
            </div>
        </div>
    <h3 id="topic-differences">Topic differences</h3>
    <table>
    <thead>
    <tr>
    <th>Category</th>
    <th>Predict-ability</th>
    </tr>
    </thead>
    <tbody>
    <tr>
    <td><strong>Nature</strong></td>
    <td>Consistently one of the easiest classes to classify (Highest recall).</td>
    </tr>
    <tr>
    <td><strong>Relationships</strong></td>
    <td>Hard for classic models to classify, but BERT significantly boosts recall (0.73). Contextual/semantic understanding helps here.</td>
    </tr>
    <tr>
    <td><strong>Religion</strong></td>
    <td>Moderately hard to classify across all models; tends to confuse with &quot;arts&amp;sciences&quot; or &quot;love&quot;.</td>
    </tr>
    <tr>
    <td><strong>Love</strong></td>
    <td>Fairly stable performance across all models (around 0.5 f1).</td>
    </tr>
    <tr>
    <td><strong>Arts &amp; Sciences</strong></td>
    <td>Variable. Logistic Regression performs well but drops on BERT — likely due to more abstract or niche jargons.</td>
    </tr>
    </tbody>
    </table>
    <h3 id="-conslusions-"><strong>Conslusions:</strong></h3>
    <h4 id="logistic-regression-and-svm">Logistic regression and SVM</h4>
    <p>Both achieve around 50% accuracy, which is normal and rather high for text classification without deep contextual embeddings. Likely stemmed from keyword-based patterns from TF-IDF input vector.</p>
    <h4 id="naive-bayes">Naive Bayes</h4>
    <p>Severely under-performs. Which is understandable due to the assumption of conditional independence between classes being violated in poetic context.</p>
    <h4 id="bert">BERT</h4>
    <p>Despite being a transformer-based model. BERT&#39;s accuracy do not raise much highert than the other model (i.e take Logistic regression as a comparison). However, per-class accuracy raises, especially for &quot;relationships&quot; poems.</p>
    <h4 id="overall">Overall</h4>
    <ul>
    <li><p>No models significantly out-performs the 50% mark, which indicates this task is highly difficult, maybe due to overlapping categories or high innate randomness between people who labels the poems.</p>
    </li>
    <li><p>Logistic Regression is a solid baseline for this dataset.</p>
    </li>
    <li><p>BERT performs worse than expected, which may due to not enough data or lack of semantic specific pre-training. </p>
    </li>
    </ul>
    </section>
    </>
    )
}