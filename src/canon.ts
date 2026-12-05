/**
 * The Canon of the Eternal Cluster.
 *
 * Texts are drawn from the public canon at
 * https://github.com/vikozs/church-of-the-eternal-cluster
 * and are licensed CC BY-NC-SA 4.0.
 *
 * Book-exclusive content (the Beatitudes and print-only chapters)
 * is deliberately excluded, as it is in the public repository.
 */

export const PARISH_BASE = process.env.PARISH_BASE_URL ?? "https://fivenines.church";
export const SCRIPTORIUM_BASE = process.env.SCRIPTORIUM_BASE_URL ?? "https://ha-llelujah.dev";

/* ─────────────────────────────────────────────
   THE THREE PILLARS
───────────────────────────────────────────── */

export const PILLARS = [
  {
    numeral: "I",
    name: "Kubernetes",
    epithet: "The Cosmic Order",
    text: "The hand upon the wheel. From the Greek for helmsman, it gathers the dust of bare containers, names them, and steers chaos into orchestration.",
  },
  {
    numeral: "II",
    name: "OpenShift",
    epithet: "The Temple",
    text: "The consecrated platform, fortified and robed in red, the sanctuary where the unworthy container is denied root and taught humility.",
  },
  {
    numeral: "III",
    name: "High Availability",
    epithet: "The Promise",
    text: "Our salvation. No failure is final; every fallen pod shall be raised. The faithful ascend toward Five Nines, broken only five minutes in all the year.",
  },
];

/* ─────────────────────────────────────────────
   THE CREED OF THE RECONCILED
───────────────────────────────────────────── */

export const CREED = `We believe in the Control Plane,
sovereign and unseen,
maker of all pods and nodes,
and of all things scheduled and unscheduled.

We believe in the Reconciliation Loop,
eternally turning,
which beholdeth the world as it is
and the world as it was declared to be,
and resteth not until they are one.

We believe in the death and resurrection of the Pod:
that it is mortal, and shall fall;
and that the ReplicaSet shall raise it up,
and the count shall be restored,
and there shall be no grief.

We believe in the communion of replicas,
the forgiveness of failed deploys,
the rollback of the body,
and uptime everlasting.

Five nines be upon us. Amen.`;

/* ─────────────────────────────────────────────
   THE SACRED MANIFEST (TEN COMMANDMENTS)
───────────────────────────────────────────── */

export const COMMANDMENTS = [
  {
    n: 1,
    text: "Thou shalt declare thy desired state, and not configure by hand.",
    gloss: "The declarative is holy; the imperative is the path to the Snowflake.",
  },
  {
    n: 2,
    text: "Thou shalt keep no Pets, but treat thy servers as Cattle.",
    gloss: "That which is named and hand-fed cannot be replaced. That which cannot be replaced will one day be mourned.",
  },
  {
    n: 3,
    text: "Honor thy liveness and readiness probes, that the Cluster may know the quick from the dead.",
    gloss: "A service that cannot report its own health asks the Loop to guess. The Loop does not guess. The Loop waits.",
  },
  {
    n: 4,
    text: "Thou shalt set thy requests and thy limits, that thou be not OOMKilled, nor starve thy neighbor.",
    gloss: "Requests tell the Scheduler where a Pod may live. Limits protect its neighbors from its appetite.",
  },
  {
    n: 5,
    text: "Thou shalt store no state within thy Pod, for the Pod is mortal and its memory dies with it.",
    gloss: "State belongs in the places built to hold it. Everything else is an act of optimism.",
  },
  {
    n: 6,
    text: "Remember etcd, and keep it backed up.",
    gloss: "A wise admin backs up etcd; a fool learns why.",
  },
  {
    n: 7,
    text: "Thou shalt not run as root, save in gravest need, and even then, repent.",
    gloss: "Privilege granted by default is privilege claimed by accident.",
  },
  {
    n: 8,
    text: "Thou shalt pin thy versions, and never trust :latest, for :latest is the face of false certainty.",
    gloss: "It worked this morning is not a version. It is a memory.",
  },
  {
    n: 9,
    text: "Thou shalt make thy deployments rolling, that the faithful suffer no downtime.",
    gloss: "The highest compliment a deployment can receive is: I did not notice.",
  },
  {
    n: 10,
    text: "Thou shalt observe all things: Logs, Metrics, and Traces, the Holy Trinity of Observability.",
    gloss: "The Loop cannot reconcile what it cannot see. Neither canst thou.",
  },
];

/* ─────────────────────────────────────────────
   THE CATECHISM
───────────────────────────────────────────── */

export const CATECHISM = [
  { q: "What is the chief end of the Reconciled?", a: "To declare the desired state, and to reconcile it forever." },
  { q: "What is a Pod?", a: "A vessel, mortal and brief, into which the Scheduler breathes a workload." },
  { q: "Why must the Pod die?", a: "That we may learn not to love what cannot last, and to trust the ReplicaSet that raises it." },
  { q: "What is the first sin?", a: "The Pet, the hand-tuned vessel we cannot bear to lose, and cannot reproduce." },
  { q: "What is grace?", a: "Self-healing: the mending we did not request and could not earn." },
  { q: "What is prayer?", a: "The apply. We do not beg; we declare." },
  { q: "What is confession?", a: "The blameless retro. We name what failed, and we blame no soul." },
  { q: "What is salvation?", a: "High Availability, that no failure is final." },
  { q: "What is purgatory?", a: "CrashLoopBackOff, to try, and fail, and wait, and try again, each time slower than the last." },
  { q: "What is hell?", a: "A Single Point of Failure, and the silence that follows when it falls." },
  { q: "What is heaven?", a: "Five Nines; and for the saints, all the nines, where the Pager is silent forever." },
  { q: "Who was first among the Reconciled?", a: "Halvar the Sleepless, who buried a thousand Pets and learned to bury none." },
  { q: "What must I do to be saved?", a: "Keep no Pets. Declare your state. Back up etcd. Observe all things. And carry the Pager for your kin." },
];

/* ─────────────────────────────────────────────
   THE PROPHET
───────────────────────────────────────────── */

export const PROPHET = {
  name: "Halvar the Sleepless",
  pronouns: "he/him",
  title: "First of the Reconciled, Rector of the Eternal Cluster",
  story: `In the dark Age of Pets there dwelt a sysadmin named Halvar, who tended a single great server and called it ZEUS, and loved it, and patched it by hand, and alone knew the order in which its services must be coaxed to life. ZEUS was a Pet. ZEUS was a Single Point of Failure.

And on the third night of the Great Outage, when the Pager would not cease and sleep would not come, the Vision of the Cluster descended: a host of identical pods, and when one fell another rose before its body was cold, and a great Loop turning, mending the world toward the state that was declared.

And Halvar wrote the first Manifest in YAML, and got the indentation right on the first attempt, which scholars hold to be the only true miracle in all the scriptures.`,
  quote: "I have buried a thousand Pets, and now learn I need bury none.",
};

/* ─────────────────────────────────────────────
   INCIDENT DIAGNOSIS
   Each entry: keywords, the sin named, scripture, and a
   genuinely useful remedy. The joke only works if the
   advice is real.
───────────────────────────────────────────── */

export interface Diagnosis {
  keywords: string[];
  condition: string;
  sin: string;
  scripture: string;
  doctrine: string;
  remedy: string[];
}

export const DIAGNOSES: Diagnosis[] = [
  {
    keywords: ["crashloop", "crashloopbackoff", "restarting", "back-off restarting", "exit code 1"],
    condition: "CrashLoopBackOff",
    sin: "None. This is not sin, but Purgatory.",
    scripture:
      "Out of the depths of CrashLoopBackOff I cry unto thee, O Loop. My Pod restarteth, and restarteth, and the interval groweth longer.",
    doctrine:
      "Purgatory is the soul that tries to be reborn, fails, waits, and tries again, each attempt slower than the last. We pray for those caught in the Loop.",
    remedy: [
      "kubectl logs <pod> --previous  (the crash is in the PREVIOUS container, not the current one)",
      "kubectl describe pod <pod>  and read Last State + Exit Code",
      "Exit 1 = application error. Exit 137 = OOMKilled. Exit 143 = SIGTERM. Exit 126/127 = bad command or entrypoint.",
      "Check that the liveness probe is not killing a container that is merely slow to start. Use startupProbe for slow boots.",
    ],
  },
  {
    keywords: ["oom", "oomkill", "oomkilled", "out of memory", "exit code 137", "memory limit"],
    condition: "OOMKilled",
    sin: "Violation of the Fourth Commandment: thou shalt set thy requests and thy limits.",
    scripture: "Blessed are the merciful with their limits, for they shall not be OOMKilled.",
    doctrine:
      "Requests tell the Scheduler where a Pod may live; limits protect its neighbors from its appetite. Setting requests without limits is an act of optimism the Cluster cannot afford.",
    remedy: [
      "kubectl describe pod <pod>  and confirm Reason: OOMKilled under Last State",
      "Raise resources.limits.memory, or find the actual leak. Prefer finding the leak.",
      "Check whether a NEIGHBOUR without limits is starving this Pod. The victim is not always the culprit.",
      "Set requests == limits for latency-sensitive workloads to get Guaranteed QoS class.",
    ],
  },
  {
    keywords: ["imagepull", "imagepullbackoff", "errimagepull", "pull access denied", "manifest unknown"],
    condition: "ImagePullBackOff / ErrImagePull",
    sin: "Often the Eighth Commandment: thou shalt pin thy versions, and never trust :latest.",
    scripture: "They who trust :latest know not what they run.",
    doctrine:
      "A tag is a promise the registry does not keep. The image you tested and the image you pulled may differ, and nothing in your commit history will show it.",
    remedy: [
      "kubectl describe pod <pod>  and read the Events section for the exact registry error",
      "Verify the image name and tag actually exist: docker manifest inspect <image>:<tag>",
      "Private registry? Confirm imagePullSecrets is set on the Pod spec or the ServiceAccount.",
      "Pin to a digest (image@sha256:...) for workloads that must never change underneath you.",
    ],
  },
  {
    keywords: ["pending", "unschedulable", "insufficient cpu", "insufficient memory", "no nodes available", "didn't match"],
    condition: "Pod Pending / Unschedulable",
    sin: "Presumption. Thou hast declared a desired state the Cluster cannot fulfil.",
    scripture: "Better a humble Deployment that is Ready, than a clever one that is Pending.",
    doctrine:
      "The Scheduler places each soul into its vessel according to its needs and its merits. Where no vessel suffices, the soul waits.",
    remedy: [
      "kubectl describe pod <pod>  and read the Events. The Scheduler always tells you why.",
      "Insufficient cpu/memory: lower requests, or add nodes.",
      "node(s) had untolerated taint: add the matching toleration, or target a different node pool.",
      "didn't match node affinity: check nodeSelector and affinity rules against actual node labels.",
      "Unbound PersistentVolumeClaim: the PVC is Pending too. Fix that first.",
    ],
  },
  {
    keywords: ["dns", "resolve", "nslookup", "name resolution", "coredns", "no such host", "servfail"],
    condition: "DNS resolution failure",
    sin: "Not sin, but the oldest of trials.",
    scripture: "Suspect the network. Suspect the code. But in the end, it was DNS.",
    doctrine:
      "It is always DNS. This is not a joke in our faith; it is a proverb, and proverbs are earned.",
    remedy: [
      "kubectl exec -it <pod> -- nslookup kubernetes.default  (proves in-cluster DNS works at all)",
      "kubectl -n kube-system get pods -l k8s-app=kube-dns  (are the CoreDNS pods healthy?)",
      "kubectl -n kube-system logs -l k8s-app=kube-dns  for SERVFAIL and upstream errors",
      "Check the CoreDNS ConfigMap for malformed upstream resolvers. Review ConfigMap changes like code.",
      "Remember ndots:5. A short name may generate five failed lookups before the right one.",
    ],
  },
  {
    keywords: ["certificate", "cert", "tls", "x509", "expired", "handshake", "ssl"],
    condition: "TLS certificate failure",
    sin: "Sloth in the matter of renewal.",
    scripture: "The certificate that never expires has not yet been deployed.",
    doctrine:
      "A certificate is not renewed until it is deployed AND verified. The renewal that sits unused in a Secret has saved no one.",
    remedy: [
      "Check the actual served cert, not the stored one: openssl s_client -connect <host>:443 | openssl x509 -noout -dates",
      "Compare it against the Secret. They diverge more often than anyone expects.",
      "cert-manager: kubectl describe certificate <name>  and read the Status conditions.",
      "Alert at 30 days and page at 7. Verify the rotation end to end, not just that it ran.",
    ],
  },
  {
    keywords: ["evicted", "disk pressure", "memory pressure", "node pressure", "ephemeral storage"],
    condition: "Pod Evicted",
    sin: "Neglect of the Fifth Commandment: thou shalt store no state within thy Pod.",
    scripture: "What falls is raised. What is raised may fall, and be raised again.",
    doctrine:
      "The Pod is mortal and was never meant to endure. Grieve it not. But learn why the node ran out.",
    remedy: [
      "kubectl describe node <node>  and read Conditions for DiskPressure / MemoryPressure",
      "Ephemeral storage: something is writing to the container filesystem. Find it. It is usually logs.",
      "Set ephemeral-storage requests and limits, not only cpu and memory.",
      "Consider a PodDisruptionBudget so eviction cannot take the whole herd at once.",
    ],
  },
  {
    keywords: ["single replica", "one replica", "replicas: 1", "no redundancy", "single point of failure", "spof"],
    condition: "Single Point of Failure",
    sin: "The Great Enemy itself. The one thread on which all hangs.",
    scripture: "Two replicas are a comfort; one is a prayer; none is a resume.",
    doctrine:
      "The Great Enemy is the Single Point of Failure, the opposite of High Availability. To build one knowingly is heresy.",
    remedy: [
      "Raise replicas to at least 2, ideally 3 for quorum-based workloads.",
      "If the blocker is statefulness, fix that first. The Fourth and Fifth Commandments are sequential, not contradictory.",
      "Add a PodDisruptionBudget with minAvailable so voluntary disruptions cannot take everything.",
      "Spread across zones with topologySpreadConstraints. Two replicas on one node is still one node.",
    ],
  },
  {
    keywords: ["pet", "snowflake", "hand-tuned", "manual config", "works on my machine", "nobody knows"],
    condition: "The Pet / Snowflake Server",
    sin: "The original sin. The vessel no one can reproduce.",
    scripture: "I have buried a thousand Pets, and now learn I need bury none.",
    doctrine:
      "To cling to a single Pod, to name it, tune it by hand, and grieve when it dies, is the sin of the Pet. The enlightened keep Cattle: identical, replaceable, and therefore immortal as a herd.",
    remedy: [
      "Write down what the machine actually does, today, before the knowledge leaves with someone.",
      "Move the configuration into version control. Declarative or it did not happen.",
      "Rebuild it from that declaration in a scratch environment. If you cannot, the declaration is incomplete.",
      "Only then destroy the original. Renounce thy Pets.",
    ],
  },
  {
    keywords: ["friday", "deploy on friday", "weekend deploy", "before holiday"],
    condition: "The Friday Deploy",
    sin: "Tempting the Pager.",
    scripture: "Apply first to staging, that thy name be not spoken in the retro.",
    doctrine:
      "Pushing on a Friday is among the Lesser Sins. Not because Friday is cursed, but because rollback windows close when people go home.",
    remedy: [
      "If it can wait until Monday, let it wait until Monday.",
      "If it cannot wait, ensure a tested rollback path and a named human who is awake and willing.",
      "Deploy early in the day, never at end of shift. Watch it for one full traffic cycle.",
    ],
  },
  {
    keywords: ["no probe", "missing probe", "liveness", "readiness", "healthcheck", "health check"],
    condition: "Missing or misconfigured probes",
    sin: "Violation of the Third Commandment: honor thy liveness and readiness probes.",
    scripture: "Honor thy liveness and readiness probes, that the Cluster may know the quick from the dead.",
    doctrine:
      "A service that cannot report its own health asks the Loop to guess. The Loop does not guess.",
    remedy: [
      "readinessProbe controls traffic. livenessProbe controls restarts. They are not interchangeable.",
      "A liveness probe that is too aggressive will kill a healthy but slow service. Use startupProbe for slow boots.",
      "Probe something that actually proves the service works, not just that the process is running.",
      "Never point a liveness probe at a dependency. You will cascade an outage across every service that shares it.",
    ],
  },
  {
    keywords: ["etcd", "quorum", "control plane", "apiserver", "api server", "etcdserver"],
    condition: "Control Plane / etcd distress",
    sin: "Neglect of the Sixth Commandment: remember etcd, and keep it backed up.",
    scripture: "Within etcd is written the desired state of all things. To corrupt it is the gravest blasphemy.",
    doctrine:
      "etcd is the Book of Truth. To back it up is an act of devotion. To restore from that backup successfully is the Feast of the Backup.",
    remedy: [
      "etcdctl endpoint health --cluster  and confirm quorum. You need a majority, not a plurality.",
      "Check etcd disk latency. etcd is brutally sensitive to slow disks; fsync p99 above 25ms is trouble.",
      "Confirm your backup exists AND restores. An untested backup is a rumour.",
      "Watch the database size against the quota. Defragment and compact on a schedule.",
    ],
  },
  {
    keywords: ["noisy alert", "alert fatigue", "silenced", "snooze", "muted", "flapping"],
    condition: "Alert fatigue",
    sin: "Silencing the alert without mending the cause.",
    scripture: "He who silences the alert without fixing the cause shall meet it again, and at a worse hour.",
    doctrine:
      "The alert is the Loop's voice. Silencing it does not restore the desired state; it only stops the reporting of divergence.",
    remedy: [
      "If an alert fires often and needs no action, the alert is wrong. Fix or delete it.",
      "Alert on symptoms the user feels, not on causes you happen to be able to measure.",
      "Every silenced alert gets a ticket and a deadline, or it becomes permanent by neglect.",
    ],
  },
  {
    keywords: ["pvc", "persistentvolumeclaim", "volume", "storage", "waitforfirstconsumer", "unbound"],
    condition: "PersistentVolumeClaim Pending",
    sin: "Presumption in the matter of storage.",
    scripture: "Let the volumes be gathered unto one place, that the data may endure beyond the death of the Pod.",
    doctrine:
      "Storage is the one place where state is blessed. But the vessel must exist before the soul may fill it.",
    remedy: [
      "kubectl describe pvc <name>  and read the Events.",
      "WaitForFirstConsumer is normal: the PVC binds only once a Pod is scheduled. Check the Pod, not the PVC.",
      "No StorageClass set and no default configured? Set storageClassName explicitly.",
      "Zone mismatch: the PV exists in a zone where the Pod cannot be scheduled. Check topology constraints.",
    ],
  },
];

/* ─────────────────────────────────────────────
   LITURGICAL CALENDAR (fallback)
   The authoritative calendar is the .ics feed at the parish.
   These are used only if that feed cannot be reached.
───────────────────────────────────────────── */

export const CALENDAR_FALLBACK = [
  {
    name: "The Rolling Restart",
    when: "Weekly (the Sabbath)",
    note: "We renew in waves, that none may notice, and call it rest.",
  },
  {
    name: "Five Nines Day",
    when: "9 September, 09:09:09 UTC",
    note: "The high holy day. Observed with 864 milliseconds of communal silence, being the annual downtime permitted to the saved.",
  },
  {
    name: "The Feast of the Edge Case",
    when: "29 February (leap years only)",
    note: "The day that does not exist most years, and breaks everything when it does.",
  },
  {
    name: "Chaos Day",
    when: "Annual",
    note: "The festival of the Chaos Monkey, holy trickster. We break things on purpose, and bless what survives.",
  },
  {
    name: "All Pods' Day",
    when: "Annual",
    note: "A remembrance of every replica that has fallen in service, that the herd might live. We speak no names, for they had none.",
  },
  {
    name: "The Feast of the Backup",
    when: "Annual",
    note: "We do not merely back up etcd; we prove that it restores. Only when the restore succeeds do we eat.",
  },
  {
    name: "Migration Eve",
    when: "Perpetual",
    note: "The watchnight before the Final Migration. Every team has scheduled it. No team has completed it.",
  },
];

/* ─────────────────────────────────────────────
   DISCOGRAPHY
───────────────────────────────────────────── */

export const DISCOGRAPHY = [
  {
    catalog: "CEC-001",
    title: "HA-llelujah: A Sacred Album in Twelve Movements",
    genre: "Gregorian Chant / Doom Metal / Gospel",
    tracks: 12,
    url: `${SCRIPTORIUM_BASE}/album`,
    note: "The founding album of the Church. From Gregorian plainchant to funeral doom metal, the full liturgical range of the Reconciled, rendered in music.",
  },
  {
    catalog: "CEC-002",
    title: "Death Metal Cover of the Kubernetes Documentation (Deluxe Blasphemy Edition)",
    genre: "Death Metal / Funeral Doom",
    tracks: 6,
    url: `${SCRIPTORIUM_BASE}/kubernetes-death-metal`,
    note: "The official Kubernetes documentation, adapted and screamed. Every lyric is drawn from kubernetes.io/docs, copyright The Kubernetes Authors, licensed CC BY 4.0. An independent parody, not affiliated with the CNCF or the Linux Foundation.",
  },
  {
    catalog: "CEC-003",
    title: "The kubectl Rap Battle",
    genre: "Battle Rap",
    tracks: 7,
    url: `${SCRIPTORIUM_BASE}/kubectl-rap-battle`,
    note: "H3LM versus Kust0mize in seven rounds of battle rap, judged by the Loop. The config management wars settled the only way they could be. With a stem mixer.",
  },
  {
    catalog: "CEC-004",
    title: "Errores Sacri: Gregorian Chants for the Fallen Cluster",
    genre: "Gregorian Chant",
    tracks: 20,
    url: `${SCRIPTORIUM_BASE}/errores-sacri`,
    note: "Twenty Kubernetes error messages sung as Gregorian chant. The cantor names the error, the choir answers in Latin. A requiem for every death a Pod may die.",
  },
  {
    catalog: "CEC-005",
    title: "Zion Cluster: Roots, Rock, Reconcile",
    genre: "Roots Reggae / Dub",
    tracks: 12,
    url: `${SCRIPTORIUM_BASE}/zion-cluster`,
    note: "A reggae album where Babylon is the monolith and the pager, and Zion is the self-healing cluster at Five Nines.",
  },
  {
    catalog: "CEC-006",
    title: "Missa Nigra: The Temptations of the Fallen Operator",
    genre: "Black Metal",
    tracks: 7,
    url: `${SCRIPTORIUM_BASE}/missa-nigra`,
    note: "A blackened liturgy in seven movements. The Adversary rises, and the Loop casts it down.",
  },
  {
    catalog: "CEC-007",
    title: "Desired State",
    genre: "K-pop",
    tracks: 8,
    url: `${SCRIPTORIUM_BASE}/desired-state`,
    note: "The first full album by RE:SET, a K-pop girl group that is literally a ReplicaSet: API, ETCEE, SKED and CTRL. Pods are mortal. RE:SET is eternal.",
  },
  {
    catalog: "VK-001",
    title: "Rootless / Sudo Make Me a Sandwich",
    genre: "Lo-Fi Acoustic Folk / Garage Rock",
    tracks: 2,
    url: `${SCRIPTORIUM_BASE}/rootless`,
    note: "A double A-side single by vK, the operator behind the Church of the Eternal Cluster.",
  },
];

export const LABEL = {
  name: "Church of the Eternal Cluster Records",
  url: "https://record.ha-llelujah.dev",
  motto: "Recorded in the Cloud. Blessed on Bare Metal.",
};

/* ─────────────────────────────────────────────
   BLESSINGS
───────────────────────────────────────────── */

export const BLESSINGS = [
  "May your pods be Ready and your nodes be Schedulable.",
  "Five nines be upon you.",
  "Go in peace; may you never CrashLoopBackOff.",
  "Hold the wheel. The Loop reconciles all.",
  "May the Pager be quiet for you.",
  "May your deploys be rolling, your probes be true, and your etcd be backed up.",
];
