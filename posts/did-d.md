---
title: Diff in Diff without the Diff
shorthand: 'DiD\D'
description: Parallel pretrends do not establish homogeneous treatment responses within the population. Universal treatment can expose latent population heterogeneity orthogonal to treatment.
pubDate: 2026-12-21
author: "@oliverbeige"
affiliation: "@integritymachines"
---

## Abstract

Parallel pretrends do not establish homogeneous treatment responses within the population. Universal treatment can expose latent population heterogeneity orthogonal to treatment.

## 1. Universal treatment

Staggered and attenuated treatment designs exploit differences in timing and intensity, respectively. In DiD\\D, the treatment path is identical across units in onset $t_0$, duration and intensity. We compare responses across groups defined by pre-treatment characteristics.

Let $i=1,\ldots,N$, $t\in\mathbb Z$. Fix a partition $g_i=g(\mathcal F_{i,t_0^-})$ using pre-treatment information. Write $\mathcal G$ for its $G\ge 2$ groups, $\pi_g=\Pr(g_i=g)>0$ and $E_g[X]=E[X\mid g_i=g]$. Assume integrability and no anticipation. For $K\ge 1$,

$$
D_{it}=D_t=\mathbf 1[t\ge t_0],\qquad
\mathbf Y_{it}=\mathbf Y_{it}(0)+D_t\boldsymbol\tau_{it}\in\mathbb R^K.
$$

$\mathbf Y_{it}(0)$ is the outcome in the absence of the event. The regime effect $\boldsymbol\tau_{it}$ includes any effects transmitted through other units.

Prespecify finite nonempty windows $\mathcal T_-\subset\{t<t_0\}$ and $\mathcal T_+\subset\{t\ge t_0\}$ and real weights summing to one in each window. Define

$$
\begin{aligned}
\mathbf Q_i(\mathbf X)
&:=\sum_{t\in\mathcal T_+}w_t^+\mathbf X_{it}
-\sum_{t\in\mathcal T_-}w_t^-\mathbf X_{it},\\
\mathbf q_g
&:=E_g[\mathbf Q_i(\mathbf Y)]
=\boldsymbol\mu_g+\boldsymbol\tau_g,\\
\boldsymbol\mu_g&:=E_g[\mathbf Q_i(\mathbf Y(0))],\qquad
\boldsymbol\tau_g:=\sum_{t\in\mathcal T_+}w_t^+E_g[\boldsymbol\tau_{it}].
\end{aligned}
$$

The observed difference decomposes as

$$
\begin{aligned}
\mathbf B_{gr}&:=\mathbf q_g-\mathbf q_r
=(\boldsymbol\mu_g-\boldsymbol\mu_r)+\boldsymbol\Delta_{gr},\\
\boldsymbol\Delta_{gr}&:=\boldsymbol\tau_g-\boldsymbol\tau_r.
\end{aligned}
$$

Assume a common mean untreated contrast for the chosen windows and weights.

$$
A_1(Q)\colon\quad \boldsymbol\mu_g=\boldsymbol\mu\quad\forall g
\quad\Longrightarrow\quad
\mathbf B_{gr}=\boldsymbol\Delta_{gr}\quad\forall g,r.
$$

Untreated levels may differ. Differences in untreated paths may cancel within the contrast. Grouping on pre-treatment outcomes can violate $A_1(Q)$ through mean reversion.

## 2. DiD\\D

Let $\mathcal G=\{+,-\}$ and $K=1$. The labels encode an ex ante prediction of opposing responses. Under $A_1(Q)$,

$$
H_D\colon\ \tau_+>0>\tau_-
\quad\Longrightarrow\quad
H_D^{\mathrm{id}}\colon\ \delta:=\tau_+-\tau_-=B_{+,-}>0.
$$

For any $\delta>0$ the compatible pairs are $(a+\delta,a)$, $a\in\mathbb R$. Hence $H_D$ holds exactly for $-\delta<a<0$.

For example, let sectoral inflation rise by three percentage points in one group and one point in the other. Common untreated changes of $0,2,4$ points yield $(3,1)$, $(1,-1)$ and $(-1,-3)$ respectively. All give $\delta=2$. Only the second satisfies $H_D$.

## 3. Generalized DiD\\D

**Proposition.** Under $A_1(Q)$, with no bounds on $\mathbf Y_{it}(0)$, the panel identifies the group response vector $\boldsymbol\tau=(\boldsymbol\tau_g)_g$ up to a common translation. The identified configuration has $K(G-1)$ independent scalar coordinates.

$$
\mathcal R=[\boldsymbol\tau]_\sim,\qquad
\boldsymbol\tau\sim\boldsymbol\tau'
\iff \exists\,\mathbf a\in\mathbb R^K\ \ \forall g,\quad
\boldsymbol\tau'_g=\boldsymbol\tau_g+\mathbf a.
$$

**Proof.** Fix $r$. Equality of the $G-1$ contrasts with $r$ implies $\boldsymbol\tau'_g-\boldsymbol\tau_g=\boldsymbol\tau'_r-\boldsymbol\tau_r$ for every $g$. Conversely, for any $\mathbf a\in\mathbb R^K$ set

$$
\mathbf Y'_{it}(0)=\mathbf Y_{it}(0)-D_t\mathbf a,\qquad
\boldsymbol\tau'_{it}=\boldsymbol\tau_{it}+\mathbf a.
$$

Every observed outcome and the pre-treatment partition are unchanged. Since the post-treatment weights sum to one, $\boldsymbol\mu'_g=\boldsymbol\mu-\mathbf a$ and $\boldsymbol\tau'_g=\boldsymbol\tau_g+\mathbf a$. Thus $A_1(Q)$ holds under every such translation. $\square$

For fixed shares $\pi$, the unique centered representative is

$$
\begin{aligned}
\bar{\boldsymbol\tau}_\pi&:=\sum_r\pi_r\boldsymbol\tau_r,\\
\widetilde{\boldsymbol\tau}_g
&:=\boldsymbol\tau_g-\bar{\boldsymbol\tau}_\pi
=\sum_r\pi_r\boldsymbol\Delta_{gr}
=\mathbf q_g-\sum_r\pi_r\mathbf q_r,\\
\sum_g\pi_g\widetilde{\boldsymbol\tau}_g&=\mathbf 0,\qquad
\boldsymbol\Delta_{gr}=\widetilde{\boldsymbol\tau}_g-\widetilde{\boldsymbol\tau}_r.
\end{aligned}
$$

Thus the pairwise differences, the equivalence class and the centered responses determine one another. The population mean response $\bar{\boldsymbol\tau}_\pi$ remains unrestricted.

**Dispersion.** Fix outcome units. Expanding the squared Euclidean distances gives

$$
\begin{aligned}
\mathcal I&:=\sum_g\pi_g\|\widetilde{\boldsymbol\tau}_g\|^2\\
&=\sum_g\pi_g\|\boldsymbol\tau_g\|^2-\|\bar{\boldsymbol\tau}_\pi\|^2\\
&=\tfrac12\sum_{g,r}\pi_g\pi_r\|\boldsymbol\Delta_{gr}\|^2.
\end{aligned}
$$

For two groups and one outcome, $\mathcal I=\pi_+\pi_-\delta^2$. Reversing all responses preserves $\mathcal I$ and reverses every contrast. For $\mathcal I>0$ the two configurations are distinct.

## 4. Dynamics and aggregation

Let $h=t-t_0\in\mathcal H$ with $-1\in\mathcal H$. Write $\mathcal H_-$ for $h<-1$ and $\mathcal H_+$ for $h\ge 0$ in $\mathcal H$. Define

$$
\begin{aligned}
\mathbf C_{i,h}(\mathbf X)&:=\mathbf X_{i,t_0+h}-\mathbf X_{i,t_0-1},\\
\mathbf B_{gr,h}&:=(E_g-E_r)[\mathbf C_{i,h}(\mathbf Y)],\\
\mathbf m_{gr,h}&:=(E_g-E_r)[\mathbf C_{i,h}(\mathbf Y(0))].
\end{aligned}
$$

For $h\ge 0$ let $\boldsymbol\tau_{g,h}=E_g[\boldsymbol\tau_{i,t_0+h}]$ and $\boldsymbol\Delta_{gr,h}=\boldsymbol\tau_{g,h}-\boldsymbol\tau_{r,h}$. No anticipation gives

$$
\mathbf B_{gr,h}=
\begin{cases}
\mathbf m_{gr,h},&h<0,\\
\mathbf m_{gr,h}+\boldsymbol\Delta_{gr,h},&h\ge 0.
\end{cases}
$$

Let $A_1^-$ and $A_1^+$ impose $\mathbf m_{gr,h}=\mathbf 0$ for every pair on $\mathcal H_-$ and $\mathcal H_+$ respectively. Under $A_1^+$ alone, applying the proposition at each post-treatment horizon identifies

$$
\begin{aligned}
\mathfrak R&=\bigl([(\boldsymbol\tau_{g,h})_g]_\sim\bigr)_{h\in\mathcal H_+},\\
\boldsymbol\Delta_{gr,h}&=\mathbf B_{gr,h},\qquad
\widetilde{\boldsymbol\tau}_{g,h}=\sum_r\pi_r\mathbf B_{gr,h},\\
\mathcal I_h&=\tfrac12\sum_{g,r}\pi_g\pi_r\|\mathbf B_{gr,h}\|^2.
\end{aligned}
$$

Each horizon admits an arbitrary common translation $\mathbf a_h$. The common response path remains unrestricted.

For windows in $t_0+\mathcal H$, subtracting the baseline from every observation leaves $\mathbf Q_i$ unchanged. Hence $A_1^-\land A_1^+\Rightarrow A_1(Q)$. With fixed groups and shares,

$$
\begin{aligned}
\boldsymbol\Delta_{gr}&=\sum_{t\in\mathcal T_+}w_t^+\boldsymbol\Delta_{gr,t-t_0},\\
\widetilde{\boldsymbol\tau}_g&=\sum_{t\in\mathcal T_+}w_t^+\widetilde{\boldsymbol\tau}_{g,t-t_0}.
\end{aligned}
$$

For nonnegative post-treatment weights,

$$
\begin{aligned}
&\sum_{t\in\mathcal T_+}w_t^+\mathcal I_{t-t_0}-\mathcal I\\
&\quad=\sum_g\pi_g\sum_{t\in\mathcal T_+}w_t^+
\|\widetilde{\boldsymbol\tau}_{g,t-t_0}-\widetilde{\boldsymbol\tau}_g\|^2\ge 0.
\end{aligned}
$$

Equality holds exactly when each centered response is constant over positively weighted horizons. Gaps of $2$ and $-2$ with equal time weights give $\mathcal I=0$ and $\mathcal I_h=4\pi_+\pi_-$ at both horizons.

## 5. Joint sensitivity

Relax $A_1^+$ to $\mathbf m\in\mathcal M(M)$, where $M\ge 0$ and $\mathcal M(0)$ contains exactly the arrays that vanish on $\mathcal H_+$. Each admissible array must arise from one set of untreated group paths,

$$
\mathbf m_{gr,h}=\mathbf u_{g,h}-\mathbf u_{r,h},\qquad
\mathbf u_{g,h}\in\mathbb R^K,\qquad \mathbf u_{g,-1}=\mathbf 0.
$$

Thus $\mathbf m_{gr,h}+\mathbf m_{rs,h}=\mathbf m_{gs,h}$ for every triple. Restricting arrays to $\mathcal H_-$ and $\mathcal H_+$ by subscripts, the identified set for post-treatment contrasts is

$$
\mathcal S(M)=
\{\mathbf B_+-\mathbf m_+\mid
\mathbf m\in\mathcal M(M),\ \mathbf m_-=\mathbf B_-\}.
$$

The set is sharp. Retain the observed pre-treatment panel. For any admissible path matching $\mathbf B_-$ and each $h\ge 0$, assign every unit in group $g$ the untreated change $\mathbf u_{g,h}$ from baseline. Assign the residual change to treatment. This reproduces the panel and the candidate contrasts. At $M=0$ the set is $\{\mathbf B_+\}$, as in §4. Rambachan and Roth (2023) scale $\mathcal M(M)$ to the pre-treatment gaps.

## 6. Supply Chain Cascades

In Supply Chain Cascades (SCC), expected changes in scarcity motivate the partition and the predicted signs. Let $Y_{it}$ denote sectoral inflation. Fix two nonempty groups $G^+,G^-$ from pre-event characteristics $Z_i^{\mathrm{pre}}$. Treat the sectors as the population, with equal weights within groups, so that $E_\pm$ averages over $G^\pm$. Then

$$
\Gamma_h=
\frac{1}{|G^+|}\sum_{i\in G^+}Y_{i,t_0+h}
-\frac{1}{|G^-|}\sum_{i\in G^-}Y_{i,t_0+h}.
$$

For fixed membership and weights, $\Gamma_h^{\mathrm{pre}}=\Gamma_{-1}$. Under $A_1^+$,

$$
\delta_h=\tau_{+,h}-\tau_{-,h}
=B_{+,-,h}=\Gamma_h-\Gamma_{-1}.
$$

Horizon-specific reclassification requires a matched baseline $\Gamma_h^{\mathrm{pre}}$ for each partition. A reversal can then reflect a change in membership. Divergence alone cannot establish the scarcity mechanism.

## 7. Test

Fix $r$. Under $A_1(Q)$, positivity of the shares gives

$$
\begin{aligned}
H_0\colon\ \boldsymbol\tau_g=\boldsymbol\tau_r\quad\forall g
&\iff \mathcal I=0\\
&\iff \mathbf B_{gr}=\mathbf 0\quad\forall g.
\end{aligned}
$$

Excluding $g=r$ leaves $K(G-1)$ scalar restrictions. Within-group heterogeneity is unrestricted. In the binary scalar case $B_{+,-}\le 0$ refutes the joint prediction $A_1(Q)\land H_D$.

Under $A_1^+$, dynamic homogeneity is equivalent to $\mathcal I_h=0$ for every $h\in\mathcal H_+$. Before treatment, $A_1^-\iff\mathbf B_-=\mathbf 0$. The baseline gap in changes is zero by construction. Even exact pre-treatment equality permits a group-specific untreated change at onset. With a single event, adding units to the groups does not remove it. Placebo onset dates before $t_0$ show how large such changes usually are.

These are population restrictions. Sample contrasts share a reference group and, across horizons, a baseline. A joint test requires a sampling model and an estimate of the covariance among contrasts. Positive sample dispersion alone cannot establish heterogeneity.

## 8. Hand notes

Causal experiment design to link treatments to outcomes requires splitting the observed population into a treatment group and a control group. Differences in outcomes (“post-trends”) are attributed to the treatment if we can assume that the population is “sufficiently homogeneous”, meaning that the known heterogeneities can be controlled for.

The counterfactual assumption is that if we split the population differently and expose a different subpopulation to the treatment, the difference in outcomes will stay the same, just observed in a different population split.

In most experiments, we don’t have the luxury of running multiple experiments with different population splits. Especially in observational studies, where the experimenter has little or no control over the treatment, we often have to make do with what we’re provided.

To get around this, “parallel pre-trends” are often treated as if they settled the question of population homogeneity. The condition is that under no treatment (meaning “before treatment”) the population behaves the same way (or differences in behavior can be controlled for).

This misses a critical test. Would the population still behave the same way (or differ in ways we can control for) if the treatment were introduced to the whole population?

DiD\\D then proposes a three-step experiment.

1. No exposure: does the population move in parallel? (pre-trends)
2. Full exposure: does it still move in parallel? (latent heterogeneity test)
3. Partial exposure: what does the treatment do? (post-trends)

Without that intermediate full exposure, we cannot empirically separate outcomes induced by the treatment from outcomes that expose unanticipated pre-existing latent heterogeneity in the population. A simple DiD design then lacks the external validity to describe the population’s response to the treatment.

## Cites

**Designs that delimit the contribution**

- **Callaway and Sant’Anna (2021).** [*Difference-in-Differences with Multiple Time Periods*](https://doi.org/10.1016/j.jeconom.2020.12.001), *Journal of Econometrics* 225(2), 200–230, Assumptions 4–5. Variation in adoption dates can supply untreated comparisons even when every unit eventually adopts.
- **de Chaisemartin and D’Haultfœuille (2026).** [*Difference-in-Differences Estimators of Intertemporal Treatment Effects*](https://doi.org/10.1162/rest_a_01414), *The Review of Economics and Statistics* 108(4), 863–880. Variation in treatment paths supplies comparisons between switchers and groups that have yet to switch.
- **Xu, Zhao and Ding (2026).** [*Factorial Difference-in-Differences*](https://doi.org/10.1080/01621459.2026.2628343), *Journal of the American Statistical Association* 121(554), 963–975, Proposition 1, §6.2 and [Supplement §A2.5](https://yiqingxu.org/papers/2025_fdid/fdid.pdf#page=47). Universal exposure permits pairwise identification of effect modification.

**Foundations**

- **Snow (1855).** [*On the Mode of Communication of Cholera*](https://www.gutenberg.org/files/72894/72894-h/72894-h.htm), 2nd ed., Table XII. Comparative change. Snow compares mortality in 1849 and 1854 across districts grouped by water supply.
- **Neyman (1923).** [*On the Application of Probability Theory to Agricultural Experiments*, §9](https://doi.org/10.1214/ss/1177012031), English translation (1990). Potential outcomes. For each unit and date, the two regimes define two outcomes. We observe one.
- **Fisher (1925).** [*Statistical Methods for Research Workers*, ch. VII](https://psychclassics.yorku.ca/Fisher/Methods/chap7.htm). Interaction and analysis of variance. The binary contrast is a group-by-period interaction. Dispersion measures variation between group mean responses.
- **Koopmans and Reiersøl (1950).** [*The Identification of Structural Characteristics*](https://doi.org/10.1214/aoms/1177729837), §2.3. Identification. A characteristic is identified if it agrees across all observationally equivalent structures. Here the relative responses agree while the common level can vary.
- **Lehmann and Romano (2005).** [*Testing Statistical Hypotheses*](https://link.springer.com/book/10.1007/0-387-27605-X), 3rd ed., Example 6.2.1(i). Maximal invariance. Differences from a reference group distinguish all configurations up to common translation. Dispersion alone cannot do so.
- **Manski (1990).** [*Nonparametric Bounds on Treatment Effects*](https://www.jstor.org/stable/2006592). Partial identification. Retain every relative response configuration compatible with the observations and the restrictions on missing counterfactuals.
- **Rambachan and Roth (2023).** [*A More Credible Approach to Parallel Trends*](https://doi.org/10.1093/restud/rdad018), *The Review of Economic Studies* 90(5), 2555–2591. Sensitivity. Pre-treatment gaps bound the untreated gaps allowed after treatment.
