window.ARTICLE_QUIZZES = {
  "/articles/inside-the-model/": [
    {
      "q": "What does this series follow through its five parts?",
      "choices": [
        "The cost of one GPU",
        "A single training run",
        "The representation a model builds",
        "The history of one lab"
      ],
      "answer": 2
    },
    {
      "q": "What does part 1 leave you able to point at?",
      "choices": [
        "A preference dataset",
        "A served adapter",
        "A tracked mask",
        "A contextual vector"
      ],
      "answer": 3
    },
    {
      "q": "What is part 2, Visual Control, built to do?",
      "choices": [
        "Fine-tune on one GPU",
        "Score the next token",
        "Edit a scene and hold a chosen object still",
        "Replace attention with experts"
      ],
      "answer": 2
    },
    {
      "q": "What does part 3 train on, in order?",
      "choices": [
        "Raw data first, then a preference",
        "Only human rankings",
        "Only synthetic labels",
        "Preferences first, then raw text"
      ],
      "answer": 0
    },
    {
      "q": "What does part 4 store that a forward pass does not run?",
      "choices": [
        "A frozen reference model",
        "The pixels of the training set",
        "A second copy of every token",
        "More parameters than the pass uses"
      ],
      "answer": 3
    },
    {
      "q": "What job does part 5 take on?",
      "choices": [
        "Naming an object in a video",
        "Writing the attention formula",
        "Making decoding fast enough to serve, and a fine-tune on one GPU",
        "Proving a model never invents"
      ],
      "answer": 2
    },
    {
      "q": "How does the guide say to read the series the first time?",
      "choices": [
        "Skip any part that names a paper",
        "Straight through, because later parts spend part 1's vocabulary",
        "Read only the page that matches today's bug",
        "Start at part 5 and work backward"
      ],
      "answer": 1
    },
    {
      "q": "Where do the papers for a claim sit?",
      "choices": [
        "Only on this guide",
        "Inside the code blocks",
        "At the bottom of the part that makes the claim",
        "In a separate bibliography site"
      ],
      "answer": 2
    },
    {
      "q": "When may you open a later part on its own?",
      "choices": [
        "Only after you have trained a model",
        "Never",
        "When the homepage hides the guide",
        "Once you already know the block and the links back make sense"
      ],
      "answer": 3
    },
    {
      "q": "Which selection shows up under three different names?",
      "choices": [
        "RoPE, the KV cache, and the VAE",
        "IoU, NMS, and a convolution",
        "RLHF, DPO, and QLoRA",
        "Attention selects tokens, SwiGLU selects features, a gate selects experts"
      ],
      "answer": 3
    }
  ],
  "/articles/the-core-engine/": [
    {
      "q": "What is a contextual representation?",
      "choices": [
        "A stored key from a previous request",
        "A vector that has been mixed with the other tokens",
        "The token id itself",
        "A longer vector than the embedding"
      ],
      "answer": 1
    },
    {
      "q": "Why does the token for \"bank\" start out the same beside a river and beside a loan?",
      "choices": [
        "Attention is causal",
        "An embedding table always returns the same vector for the same id",
        "The loss is cross-entropy",
        "RoPE has not been applied yet"
      ],
      "answer": 1
    },
    {
      "q": "What happens if you stack linear layers with nothing between them?",
      "choices": [
        "They become attention",
        "They collapse into one mix",
        "They implement SwiGLU",
        "They store a position"
      ],
      "answer": 1
    },
    {
      "q": "How does attention weight the mix for one token?",
      "choices": [
        "By how well its query matches each key",
        "By the order of the vocabulary",
        "By the norm of the residual",
        "By a fixed window of neighbors"
      ],
      "answer": 0
    },
    {
      "q": "In a language model, which positions may a token look at?",
      "choices": [
        "Every position, including the future",
        "Earlier positions only",
        "The class token only",
        "Only later positions"
      ],
      "answer": 1
    },
    {
      "q": "What does RoPE change about a query-key match?",
      "choices": [
        "It replaces the softmax",
        "It gates features inside the feed-forward",
        "The match depends on the distance between the tokens",
        "It adds a learned position vector"
      ],
      "answer": 2
    },
    {
      "q": "What does SwiGLU decide?",
      "choices": [
        "Which expert runs",
        "Which tokens may look backward",
        "Which features of the mix survive",
        "Which past keys to cache"
      ],
      "answer": 2
    },
    {
      "q": "What does a block write onto the incoming vector?",
      "choices": [
        "A new embedding from the table",
        "Its change, added to the vector that entered",
        "A replacement of the whole vector",
        "The loss"
      ],
      "answer": 1
    },
    {
      "q": "Where does RMSNorm sit in the block described here?",
      "choices": [
        "Before attention, and again before the feed-forward",
        "On the token ids",
        "Inside the softmax",
        "Only after the last block"
      ],
      "answer": 0
    },
    {
      "q": "How does the cost of comparing every allowed query and key grow?",
      "choices": [
        "It stays constant",
        "With the vocabulary size only",
        "With the square of the sequence length",
        "With the number of experts"
      ],
      "answer": 2
    }
  ],
  "/articles/visual-control/": [
    {
      "q": "In what order are the nine pages meant to be read the first time?",
      "choices": [
        "The worked edit first",
        "Training first, then the network",
        "Any order",
        "The order in which a later page uses an earlier one"
      ],
      "answer": 3
    },
    {
      "q": "What are the first two pages?",
      "choices": [
        "FSDP and a production contract",
        "A sampler and a video model",
        "A network written out, and IoU, NMS, and convolution",
        "CLIP and a language model"
      ],
      "answer": 2
    },
    {
      "q": "What do ViT, CLIP, SAM, flow, and a tracker turn a picture into?",
      "choices": [
        "A preference pair",
        "A value with a type",
        "A noise schedule",
        "A sharded optimizer"
      ],
      "answer": 1
    },
    {
      "q": "What are diffusion, a text-to-video stack, and a tokenizer for?",
      "choices": [
        "Sharding optimizer state",
        "A reward model",
        "The backward pass of a two-layer network",
        "Frames that agree with each other"
      ],
      "answer": 3
    },
    {
      "q": "What are FSDP and FlashAttention doing in this part?",
      "choices": [
        "Making the training step fit",
        "Naming a mask",
        "Comparing a caption with an image",
        "Pasting a latent"
      ],
      "answer": 0
    },
    {
      "q": "What is the last of the nine pages?",
      "choices": [
        "The VAE",
        "The contract between the models",
        "The derivation of backprop",
        "The optical-flow constraint"
      ],
      "answer": 1
    },
    {
      "q": "What does the worked edit, holding an object still, spend?",
      "choices": [
        "Expert capacity",
        "The mask, the sampler, and the noise budget",
        "Only a text prompt",
        "A reward model and a KL penalty"
      ],
      "answer": 1
    },
    {
      "q": "Which earlier part is still the vocabulary for attention?",
      "choices": [
        "Part 1, the core engine",
        "Part 5, serving",
        "The experience essay",
        "Part 4, the experts"
      ],
      "answer": 0
    },
    {
      "q": "What does part 3 explain that this part uses?",
      "choices": [
        "How a typeahead tree works",
        "How to shard a GPU",
        "Why repairing damaged data is a training objective",
        "Why a payment must happen once"
      ],
      "answer": 2
    },
    {
      "q": "During the worked edit, what does latent blending paste back where the mask is closed?",
      "choices": [
        "A random expert",
        "The source latent",
        "The optimizer state",
        "A new text embedding"
      ],
      "answer": 1
    }
  ],
  "/articles/visual-control/from-scratch/": [
    {
      "q": "Why is the loss written as half the squared distance?",
      "choices": [
        "So the derivative with respect to y is the residual y − t",
        "So ReLU becomes smooth",
        "So the network has one layer",
        "So the weights stay positive"
      ],
      "answer": 0
    },
    {
      "q": "What is backpropagation, as this page defines it?",
      "choices": [
        "A second copy of the forward pass",
        "A search over learning rates",
        "A finite difference at the ReLU corner",
        "The chain rule from the loss back to every weight"
      ],
      "answer": 3
    },
    {
      "q": "For the second linear layer, what is the slope with respect to W₂?",
      "choices": [
        "The ReLU slope",
        "W₂ alone",
        "The residual times h",
        "The input x"
      ],
      "answer": 2
    },
    {
      "q": "Where does ReLU pass the slope, and where does it stop it?",
      "choices": [
        "It stops everywhere except zero",
        "It passes where z was positive and stops where z was negative",
        "It always passes",
        "It passes where z was negative"
      ],
      "answer": 1
    },
    {
      "q": "What slope does the implementation use at the ReLU corner, z = 0?",
      "choices": [
        "One half",
        "One",
        "Zero",
        "The residual"
      ],
      "answer": 2
    },
    {
      "q": "What shapes do the two weight matrices have?",
      "choices": [
        "They are vectors",
        "W₁ is (hidden, input) and W₂ is (output, hidden)",
        "W₁ is (output, hidden)",
        "Both are square in the vocabulary"
      ],
      "answer": 1
    },
    {
      "q": "What is the outer product in the program?",
      "choices": [
        "The matrix form of residual times input",
        "The loss",
        "The softmax",
        "The bias update only"
      ],
      "answer": 0
    },
    {
      "q": "What is one gradient-descent update?",
      "choices": [
        "A new random matrix",
        "The weight plus the loss",
        "The target minus the input",
        "The weight minus a step size times its slope"
      ],
      "answer": 3
    },
    {
      "q": "Why check the finite difference away from the ReLU corner?",
      "choices": [
        "The loss is undefined off the corner",
        "The chain rule fails for positive units",
        "The weights must be negative there",
        "The corner makes the central difference one-sided"
      ],
      "answer": 3
    },
    {
      "q": "Who showed that these slopes are enough to train the weights?",
      "choices": [
        "Ho, Jain, and Abbeel",
        "Hu and colleagues",
        "Vaswani and colleagues",
        "Rumelhart, Hinton, and Williams"
      ],
      "answer": 3
    }
  ],
  "/articles/visual-control/boxes-and-convolution/": [
    {
      "q": "What is intersection over union?",
      "choices": [
        "The shared area divided by the smaller box",
        "The sum of the two areas",
        "The distance between centers",
        "The shared area divided by the union"
      ],
      "answer": 3
    },
    {
      "q": "What IoU does a box have with itself?",
      "choices": [
        "0",
        "1",
        "1/7",
        "1/2"
      ],
      "answer": 1
    },
    {
      "q": "What IoU do the boxes (0, 0, 2, 2) and (1, 1, 3, 3) have?",
      "choices": [
        "1/2",
        "1/7",
        "1/4",
        "1"
      ],
      "answer": 1
    },
    {
      "q": "How does greedy NMS choose what to keep?",
      "choices": [
        "It keeps the largest box",
        "It sorts by score and drops a later box that overlaps a kept box too much",
        "It keeps every box above a score",
        "It averages overlapping boxes"
      ],
      "answer": 1
    },
    {
      "q": "What does a removed box do to the boxes that remain?",
      "choices": [
        "It can still suppress them",
        "It does not remove others",
        "It lowers their scores",
        "It is restored if a later box overlaps it"
      ],
      "answer": 1
    },
    {
      "q": "What does a low IoU threshold do?",
      "choices": [
        "It keeps fewer boxes",
        "It ignores score",
        "It flips the kernel",
        "It keeps every box"
      ],
      "answer": 0
    },
    {
      "q": "What sum do the convolution loops on this page compute?",
      "choices": [
        "The unflipped sum, which is cross-correlation",
        "A max over the window",
        "An average of the whole image",
        "The flipped mathematical convolution"
      ],
      "answer": 0
    },
    {
      "q": "Why can a training run that never flips the kernel still match a formula that always flips?",
      "choices": [
        "IoU corrects the flip",
        "The bias absorbs it",
        "The output size is the same either way",
        "A learned kernel can store the flip"
      ],
      "answer": 3
    },
    {
      "q": "With no invented border, how does the output size compare with the input?",
      "choices": [
        "It is the same size",
        "It is smaller by the kernel width and height, minus one",
        "It is a single number",
        "It is larger by the kernel width"
      ],
      "answer": 1
    },
    {
      "q": "Why is the parameter count the kernel rather than the image?",
      "choices": [
        "NMS deletes parameters",
        "Each pixel has its own kernel",
        "The same weights are reused at every position",
        "The kernel is flipped away"
      ],
      "answer": 2
    }
  ],
  "/articles/visual-control/vision-language/": [
    {
      "q": "What does a vision transformer do with an image?",
      "choices": [
        "It returns one mask",
        "It scores a caption with no image encoder",
        "It runs a transformer on a sequence of patches",
        "It predicts noise"
      ],
      "answer": 2
    },
    {
      "q": "What does the class token become by the end of the encoder?",
      "choices": [
        "The vector a classifier sees",
        "The mask",
        "A pixel",
        "The text embedding"
      ],
      "answer": 0
    },
    {
      "q": "What is attended over inside one patch?",
      "choices": [
        "Every pixel of the patch",
        "Only the class token",
        "The caption",
        "Nothing. Attention starts at the patch grid"
      ],
      "answer": 3
    },
    {
      "q": "How does CLIP score a batch of image-caption pairs?",
      "choices": [
        "Each true pair should beat the mismatches, in both directions",
        "The language model writes the caption",
        "A detector ranks boxes",
        "Only the image picks a caption"
      ],
      "answer": 0
    },
    {
      "q": "What comparison does the shared CLIP space support?",
      "choices": [
        "An IoU",
        "A token count",
        "The cosine of an image vector and a text vector",
        "A warp residual"
      ],
      "answer": 2
    },
    {
      "q": "Why does SAM return three masks for one click?",
      "choices": [
        "The vocabulary has three tokens",
        "A point can mean the person, the shirt, or the arm",
        "NMS requires three boxes",
        "The image encoder runs three times"
      ],
      "answer": 1
    },
    {
      "q": "Why are further SAM clicks cheap?",
      "choices": [
        "The kernel is shared",
        "The noise schedule is short",
        "The image encoding is cached",
        "The language model is frozen"
      ],
      "answer": 2
    },
    {
      "q": "What does Flamingo insert into a frozen language model?",
      "choices": [
        "Eight experts",
        "A diffusion sampler",
        "A new embedding table",
        "Gated cross-attention over a fixed handful of visual tokens"
      ],
      "answer": 3
    },
    {
      "q": "What does BLIP-2's Q-Former do?",
      "choices": [
        "It trains both encoders from scratch",
        "It shards the optimizer",
        "It predicts the noise",
        "It pulls a few tokens out of a frozen image encoder with learned queries"
      ],
      "answer": 3
    },
    {
      "q": "What is the new piece in LLaVA?",
      "choices": [
        "A temporal convolution",
        "A second vision transformer",
        "A reward model",
        "A learned projection from CLIP tokens into the language model's width"
      ],
      "answer": 3
    }
  ],
  "/articles/visual-control/motion/": [
    {
      "q": "What does brightness constancy say?",
      "choices": [
        "Every pixel moves the same amount",
        "A pixel's intensity stays constant as it moves, over a short time",
        "Brightness names the object",
        "The camera is still"
      ],
      "answer": 1
    },
    {
      "q": "Why is brightness constancy alone not enough?",
      "choices": [
        "It requires a detector",
        "It only works in color",
        "A uniform patch can slide in any direction and look the same",
        "It names an identity"
      ],
      "answer": 2
    },
    {
      "q": "What does Horn and Schunck add?",
      "choices": [
        "Neighboring pixels move together",
        "A language model",
        "A KL penalty",
        "A codebook"
      ],
      "answer": 0
    },
    {
      "q": "How does RAFT find the flow?",
      "choices": [
        "A single convolution on one frame",
        "A 3D codebook",
        "Hungarian assignment",
        "A correlation volume, and a recurrent correction that starts from zero"
      ],
      "answer": 3
    },
    {
      "q": "What is divided space-time attention?",
      "choices": [
        "A tubelet with no attention",
        "One attention over the whole clip at once",
        "Attention only on the first frame",
        "Attention inside the frame, then attention across frames"
      ],
      "answer": 3
    },
    {
      "q": "What is a ViViT tubelet?",
      "choices": [
        "A track id",
        "A noise level",
        "A patch that already covers a few consecutive frames",
        "A text token"
      ],
      "answer": 2
    },
    {
      "q": "What does flow not have, that a track does?",
      "choices": [
        "A pixel",
        "A displacement",
        "An identity",
        "A direction"
      ],
      "answer": 2
    },
    {
      "q": "How does SORT link detections?",
      "choices": [
        "An appearance vector only",
        "A memory of a click",
        "A Kalman prediction and IoU, assigned by the Hungarian method",
        "Optical flow at every pixel"
      ],
      "answer": 2
    },
    {
      "q": "What does DeepSORT add to SORT?",
      "choices": [
        "A reward model",
        "An appearance vector, so two boxes can match when they barely overlap",
        "A diffusion sampler",
        "A temporal convolution"
      ],
      "answer": 1
    },
    {
      "q": "When does this page say to use SAM 2 rather than SORT?",
      "choices": [
        "When you have a prompt and need the region, frame after frame",
        "When the clip has no motion",
        "When you are training FSDP",
        "When you already have detections and need identities"
      ],
      "answer": 0
    }
  ],
  "/articles/visual-control/diffusion/": [
    {
      "q": "Why can any noise level be drawn without the steps in between?",
      "choices": [
        "The reverse step is deterministic",
        "The network predicts velocity",
        "The mask is closed",
        "The forward process has a closed form"
      ],
      "answer": 3
    },
    {
      "q": "What is ᾱₜ?",
      "choices": [
        "The guidance scale",
        "The step size of gradient descent",
        "The network's noise prediction",
        "The fraction of the original signal still present"
      ],
      "answer": 3
    },
    {
      "q": "What does DDPM train the network to predict?",
      "choices": [
        "A mask",
        "The clean image only",
        "A velocity",
        "The noise that was added"
      ],
      "answer": 3
    },
    {
      "q": "What is added to the DDPM reverse mean?",
      "choices": [
        "A Gaussian whose variance is fixed by the schedule",
        "A text embedding",
        "Nothing",
        "The source latent"
      ],
      "answer": 0
    },
    {
      "q": "What does DDIM drop, and what does that allow?",
      "choices": [
        "The text condition",
        "The random term, so the walk is deterministic and can skip steps",
        "The closed form, so every step must be simulated",
        "The noise predictor, so a new network is required"
      ],
      "answer": 1
    },
    {
      "q": "Why can DDIM encode a photograph and run it back?",
      "choices": [
        "The coin flip cancels",
        "The deterministic map has a reverse",
        "The forward process is invertible by itself",
        "The VAE is lossless"
      ],
      "answer": 1
    },
    {
      "q": "On this page, which way does the flow-matching clock run?",
      "choices": [
        "Along a random walk",
        "From data to noise",
        "From noise to data during training",
        "From mask to prompt"
      ],
      "answer": 1
    },
    {
      "q": "What is the velocity along the straight path xₜ = (1 − t) x₀ + t x₁?",
      "choices": [
        "The constant x₁ − x₀",
        "The residual y − t",
        "The noise ε",
        "A new draw at every t"
      ],
      "answer": 0
    },
    {
      "q": "Where does flow-matching sampling start?",
      "choices": [
        "From the class token",
        "At t = 1, integrating down to t = 0",
        "At t = 0, integrating up",
        "From a fresh Gaussian at every step"
      ],
      "answer": 1
    },
    {
      "q": "What goes wrong if you apply a DDPM step to a network trained to predict velocity?",
      "choices": [
        "The mask closes",
        "Nothing. The three targets share one sampler",
        "It is a different process. The sampler has to match the target",
        "The schedule skips to zero"
      ],
      "answer": 2
    }
  ],
  "/articles/visual-control/text-to-video/": [
    {
      "q": "What is a text-to-video model, as this page defines it?",
      "choices": [
        "A tracker with a sampler",
        "An image model with a time axis",
        "A 2D convolution on one photo",
        "A language model that emits frames"
      ],
      "answer": 1
    },
    {
      "q": "For the autoencoder used in the holding-still edit, what shape is a stack of per-frame latents?",
      "choices": [
        "Frames by height by width by 3",
        "A square score matrix",
        "One code for the whole clip",
        "Frames by height-over-8 by width-over-8 by 4"
      ],
      "answer": 3
    },
    {
      "q": "What is new in the denoiser?",
      "choices": [
        "A second VAE",
        "A new text encoder only",
        "A reward model",
        "A temporal attention or a short temporal convolution, trained on video"
      ],
      "answer": 3
    },
    {
      "q": "What does the image model already know, and what must the new layers learn?",
      "choices": [
        "How to shard weights. The temporal layers learn IoU",
        "How to denoise a picture. The temporal layers learn motion",
        "Nothing. Both are trained from scratch",
        "How to track an identity. The spatial layers learn text"
      ],
      "answer": 1
    },
    {
      "q": "What does Imagen Video cascade?",
      "choices": [
        "A short low-resolution clip, then spatial super-resolution, then temporal super-resolution",
        "Three SAM masks",
        "Experts, then a gate",
        "Text, then a mask, then a box"
      ],
      "answer": 0
    },
    {
      "q": "How does text enter the denoiser?",
      "choices": [
        "Cross-attention over tokens from a frozen CLIP or T5 encoder",
        "As the first frame only",
        "As a convolution on pixels",
        "As the noise map"
      ],
      "answer": 0
    },
    {
      "q": "When does this page prefer T5 to CLIP?",
      "choices": [
        "When the caption is long and the match has to follow the wording",
        "When the first frame is the only condition",
        "When the latent is 4 channels",
        "When the clip has no text"
      ],
      "answer": 0
    },
    {
      "q": "What does one shared noise map for every frame do?",
      "choices": [
        "It freezes the clip",
        "It replaces the text encoder",
        "It trains the temporal layer",
        "It flickers"
      ],
      "answer": 0
    },
    {
      "q": "What makes neighboring frames share a decision?",
      "choices": [
        "The temporal layer",
        "An independent noise map alone",
        "NMS",
        "The class token"
      ],
      "answer": 0
    },
    {
      "q": "Which of these is one of the six architecture choices?",
      "choices": [
        "Whether to use RLHF or DPO",
        "Whether the gate picks one expert or two",
        "Whether the temporal layer is attention or convolution",
        "Whether the loss is half the squared error"
      ],
      "answer": 2
    }
  ],
  "/articles/visual-control/time/": [
    {
      "q": "Why can a per-frame tokenizer flicker even when each frame looks right?",
      "choices": [
        "The mask is closed",
        "The decoder is skipped",
        "Nothing ties the codes together",
        "The flow is zero"
      ],
      "answer": 2
    },
    {
      "q": "What can a 3D tokenizer do for a region that did not move?",
      "choices": [
        "Store pixels instead of codes",
        "Force a new code every frame",
        "Drop the frame",
        "Land on the same code twice"
      ],
      "answer": 3
    },
    {
      "q": "What does lookup-free quantization replace?",
      "choices": [
        "The diffusion sampler",
        "The optical flow",
        "The language model",
        "The search for the nearest codebook entry, with binary decisions"
      ],
      "answer": 3
    },
    {
      "q": "What may a causal tokenizer read?",
      "choices": [
        "Only the current pixel",
        "The past, and not the future",
        "The future, and not the past",
        "The text prompt"
      ],
      "answer": 1
    },
    {
      "q": "What is TokenFlow?",
      "choices": [
        "A tracker",
        "Editing a few keyframes and carrying the features along optical flow",
        "A noise schedule",
        "A per-frame VAE with no link between frames"
      ],
      "answer": 1
    },
    {
      "q": "Where is the closed-mask paste stricter than flow propagation?",
      "choices": [
        "It ignores the mask",
        "It uses a new code each frame",
        "The source latent is written back at every step and on every frame",
        "It edits every pixel from scratch"
      ],
      "answer": 2
    },
    {
      "q": "What number do you watch on a background that should be still?",
      "choices": [
        "The CLIP temperature",
        "The expert capacity",
        "The guidance scale",
        "The residual after warping the previous frame by the flow"
      ],
      "answer": 3
    },
    {
      "q": "A high residual on a static background can be which of these?",
      "choices": [
        "A cached embedding",
        "A passed quiz",
        "Flicker, a mask that slipped, or a code that changed",
        "A correct still frame"
      ],
      "answer": 2
    },
    {
      "q": "Where does the consistency you get without extra work come from?",
      "choices": [
        "Whatever the tokenizer was willing to store",
        "The score matrix",
        "The reward model",
        "The prompt"
      ],
      "answer": 0
    },
    {
      "q": "What does the generator predict, and what inflates that back to pixels?",
      "choices": [
        "Noise, then a tracker",
        "Codes, then a decoder",
        "Boxes, then NMS",
        "Pixels, then a tokenizer"
      ],
      "answer": 1
    }
  ],
  "/articles/visual-control/training/": [
    {
      "q": "About how many bytes per parameter does Adam mixed-precision training keep, against two for inference?",
      "choices": [
        "About four",
        "About one",
        "About two",
        "About sixteen"
      ],
      "answer": 3
    },
    {
      "q": "Why can a model fit for serving and not fit for a training step?",
      "choices": [
        "The tokenizer is larger",
        "The mask is full resolution",
        "Inference stores the score matrix",
        "The optimizer state dominates"
      ],
      "answer": 3
    },
    {
      "q": "What does ZeRO stage 3 shard?",
      "choices": [
        "Only the data",
        "Only the activations",
        "Parameters, gradients, and optimizer state",
        "The KV cache"
      ],
      "answer": 2
    },
    {
      "q": "When do the ranks hold a full unit of the network?",
      "choices": [
        "Never",
        "Only while that unit runs",
        "For the whole step",
        "Only during inference"
      ],
      "answer": 1
    },
    {
      "q": "After the backward pass, what leaves each rank with its shard of the gradient?",
      "choices": [
        "A paste of the source latent",
        "An all-gather that is kept",
        "A softmax",
        "A reduce-scatter"
      ],
      "answer": 3
    },
    {
      "q": "Why prefer sharding a whole transformer block over a single matrix?",
      "choices": [
        "Activations are sharded too",
        "The block has no parameters",
        "A matrix gathers once and computes more",
        "The block gathers once and then does a lot of math"
      ],
      "answer": 3
    },
    {
      "q": "What does FlashAttention refuse to store?",
      "choices": [
        "The query",
        "The N by N score matrix",
        "The weights",
        "The residual"
      ],
      "answer": 1
    },
    {
      "q": "Is FlashAttention an approximation?",
      "choices": [
        "Yes. It uses a low-rank softmax",
        "No. It matches exact attention",
        "Yes. It drops random scores",
        "Only on video"
      ],
      "answer": 1
    },
    {
      "q": "What does the tiling plus a running softmax change?",
      "choices": [
        "The vocabulary",
        "The attention formula",
        "The optimizer",
        "The schedule, not the definition"
      ],
      "answer": 3
    },
    {
      "q": "What memory does this sharding leave in place?",
      "choices": [
        "The score matrix",
        "Activation memory",
        "The full parameters",
        "The optimizer state"
      ],
      "answer": 1
    }
  ],
  "/articles/visual-control/production/": [
    {
      "q": "What is a missing value at a handoff?",
      "choices": [
        "An error, not a guess",
        "A zero mask",
        "A fresh sample",
        "The original prompt"
      ],
      "answer": 0
    },
    {
      "q": "Which models belong on the request?",
      "choices": [
        "The training job",
        "CLIP, the SAM image encoder, and a detector",
        "Diffusion and video",
        "Only the language model"
      ],
      "answer": 1
    },
    {
      "q": "Where do diffusion and video run?",
      "choices": [
        "Inside the request, before the response",
        "On a queue, as a job",
        "On the user's device only",
        "During the embedding cache"
      ],
      "answer": 1
    },
    {
      "q": "What does the job store so a retry is the same sample?",
      "choices": [
        "Only the prompt",
        "The user's name",
        "The expert ids",
        "The seed, the model id, the mask, and the step count"
      ],
      "answer": 3
    },
    {
      "q": "What is cached with the asset?",
      "choices": [
        "The noise prediction",
        "The reward",
        "The user's question",
        "Embeddings that depend only on the picture"
      ],
      "answer": 3
    },
    {
      "q": "What must the planner name even if it is wrong about the words?",
      "choices": [
        "The learning rate",
        "The rank of LoRA",
        "The mask",
        "The vocabulary"
      ],
      "answer": 2
    },
    {
      "q": "What can a low mask score, a lost track, or an unfinished sampler return?",
      "choices": [
        "An empty latent with no signal",
        "The training set",
        "A random image",
        "Another click, the previous frame, or the original asset"
      ],
      "answer": 3
    },
    {
      "q": "When do you ship a change of model, threshold, or schedule?",
      "choices": [
        "When the seed changes",
        "When the queue is empty",
        "When IoU, a CLIP score, and a warp residual move the right way on a fixed set",
        "When one generated still looks better"
      ],
      "answer": 2
    },
    {
      "q": "What belongs in the log of a visual bug?",
      "choices": [
        "The expert balance penalty",
        "The user's browser",
        "Only the prompt",
        "Model id, seed, mask hash, noise schedule, and step count"
      ],
      "answer": 3
    },
    {
      "q": "Why is the log needed when an object appears to move?",
      "choices": [
        "The prompt already determines the bug",
        "The seed is random so the bug cannot recur",
        "The mask is not stored",
        "The paste, the warp, and the tokenizer fail in ways that look alike"
      ],
      "answer": 3
    }
  ],
  "/articles/visual-control/holding-still/": [
    {
      "q": "Where does the edit actually happen?",
      "choices": [
        "In the text embedding only",
        "In the pixels, before the encoder",
        "In the latent. The decoder paints the pixels afterward",
        "In the optimizer"
      ],
      "answer": 2
    },
    {
      "q": "What latent does a 512 by 512 picture become in Stable Diffusion 1.5?",
      "choices": [
        "512 by 512 with 3 channels",
        "64 by 64 with 4 channels",
        "8 by 8 with 8 channels",
        "A single vector"
      ],
      "answer": 1
    },
    {
      "q": "What do early sampling steps commit to, and what do later steps commit to?",
      "choices": [
        "The seed, then the model id",
        "The mask, then the prompt",
        "Texture, then layout",
        "Layout, then texture"
      ],
      "answer": 3
    },
    {
      "q": "Why is a prompt not enough to keep a person still?",
      "choices": [
        "A prompt is a global condition and can still redraw the person",
        "A prompt sets the noise to zero",
        "A prompt names pixels",
        "A prompt closes the mask"
      ],
      "answer": 0
    },
    {
      "q": "To change the room and keep the person, which side of the mask is closed?",
      "choices": [
        "The room",
        "Both",
        "The person",
        "Neither"
      ],
      "answer": 2
    },
    {
      "q": "How many channels does the inpainting U-Net take in total?",
      "choices": [
        "Eight",
        "Five",
        "Nine: four noisy, four for the masked image, and one for the mask",
        "Four"
      ],
      "answer": 2
    },
    {
      "q": "What must the source side of the paste carry?",
      "choices": [
        "No noise at the last step only",
        "The same amount of noise as the edit",
        "A clean latent",
        "The text embedding"
      ],
      "answer": 1
    },
    {
      "q": "What does a higher SDEdit t₀ spend?",
      "choices": [
        "The mask",
        "The VAE",
        "The identity of the checkpoint",
        "Faithfulness to the source, in exchange for realism"
      ],
      "answer": 3
    },
    {
      "q": "What writes the closed region back?",
      "choices": [
        "IP-Adapter alone",
        "Classifier-free guidance alone",
        "The prompt",
        "The blend at every step, not the guidance weight"
      ],
      "answer": 3
    },
    {
      "q": "If the object moved and you wanted it still, which of these happened?",
      "choices": [
        "The click returned three masks",
        "The closed latent was updated, the mask was open on it, or the noise budget was large",
        "The prompt was short",
        "The decoder was the checkpoint's own"
      ],
      "answer": 1
    }
  ],
  "/articles/how-models-learn/": [
    {
      "q": "Where does the label come from in pretraining?",
      "choices": [
        "A hand-written class for every row",
        "A human ranking",
        "A frozen reference model",
        "The original example, after the training process damages it"
      ],
      "answer": 3
    },
    {
      "q": "What is the loss at one next-token step?",
      "choices": [
        "The negative log of the probability on the true next token",
        "The squared error of a noise prediction",
        "The IoU of two boxes",
        "The KL penalty alone"
      ],
      "answer": 0
    },
    {
      "q": "Why does a confident wrong guess cost so much?",
      "choices": [
        "The log of a tiny probability is a large negative number, and the loss flips the sign",
        "The vocabulary is small",
        "The causal mask is open",
        "The softmax is skipped"
      ],
      "answer": 0
    },
    {
      "q": "What can both score well under next-token prediction?",
      "choices": [
        "Only the preferred answer of a pair",
        "Only the reference model's output",
        "A true sentence and a fluent invention, when both appear in text of that kind",
        "Only sentences a person marked true"
      ],
      "answer": 2
    },
    {
      "q": "What does denoising ask the network to do?",
      "choices": [
        "Rank two replies",
        "Undo a corruption of random size",
        "Predict the next token",
        "Shard the weights"
      ],
      "answer": 1
    },
    {
      "q": "What does RLHF fit before it optimizes the policy?",
      "choices": [
        "A second tokenizer",
        "A reward model on human comparisons",
        "A diffusion schedule",
        "A frozen copy of the data"
      ],
      "answer": 1
    },
    {
      "q": "What is the KL penalty for?",
      "choices": [
        "A faster softmax",
        "A leash back toward the supervised model, against reward hacking",
        "A larger vocabulary",
        "A second reward model"
      ],
      "answer": 1
    },
    {
      "q": "What does DPO skip?",
      "choices": [
        "The separate reward model and the reinforcement-learning loop",
        "The reference model",
        "The pretrained weights",
        "The preference pairs"
      ],
      "answer": 0
    },
    {
      "q": "What does a large β do in DPO?",
      "choices": [
        "It trains a reward model",
        "It removes the reference from the loss",
        "It keeps the policy near the reference",
        "It ignores the pairs"
      ],
      "answer": 2
    },
    {
      "q": "What is still absent after the preference stage?",
      "choices": [
        "Knowledge that appears in neither pretraining nor the preferred answers",
        "The ability to prefer one reply",
        "Cross-entropy",
        "The reference model"
      ],
      "answer": 0
    }
  ],
  "/articles/scaling-with-experts/": [
    {
      "q": "Where do most of a transformer's parameters sit?",
      "choices": [
        "In the router",
        "In the embedding table",
        "In the attention projections",
        "In the feed-forward block"
      ],
      "answer": 3
    },
    {
      "q": "What does a mixture of experts run?",
      "choices": [
        "Only a shared expert",
        "Every expert on every token",
        "A few of many feed-forward copies",
        "A different attention for each token"
      ],
      "answer": 2
    },
    {
      "q": "What stays shared across tokens?",
      "choices": [
        "The optimizer",
        "Every feed-forward weight",
        "Attention",
        "The KV cache"
      ],
      "answer": 2
    },
    {
      "q": "In Mixtral 8×7B, how many experts does a token use in a layer?",
      "choices": [
        "All stored parameters",
        "1 of 64",
        "8 of 8",
        "2 of 8"
      ],
      "answer": 3
    },
    {
      "q": "Which count is compute, and which is serving memory?",
      "choices": [
        "47 billion active, and 13 billion stored",
        "13 billion active, and 47 billion that must be reachable",
        "Both are 13 billion",
        "Both are the dense 7B model"
      ],
      "answer": 1
    },
    {
      "q": "What would a softmax over every expert do?",
      "choices": [
        "Run the top two",
        "Run every expert",
        "Skip the router",
        "Drop the residual"
      ],
      "answer": 1
    },
    {
      "q": "What does sparse routing do with the scores it does not keep?",
      "choices": [
        "Averages them into the top score",
        "Stores them in the cache",
        "Sets them to zero and renormalizes the survivors",
        "Sends those experts a zero-size batch"
      ],
      "answer": 2
    },
    {
      "q": "What happens to a gate with no balance pressure?",
      "choices": [
        "The task loss goes to zero",
        "A few experts take every token, and the rest stop learning",
        "Attention is sharded",
        "Every expert stays equally busy"
      ],
      "answer": 1
    },
    {
      "q": "What happens to a token past an expert's capacity?",
      "choices": [
        "The step crashes",
        "The token is sent to every expert",
        "Its expert update is skipped and the residual continues",
        "A new expert is created"
      ],
      "answer": 2
    },
    {
      "q": "What is a shared expert for?",
      "choices": [
        "The balance penalty",
        "Replacing attention",
        "Storing the KV cache",
        "Computation every token needs, so the gate need not spend a slot on it"
      ],
      "answer": 3
    }
  ],
  "/articles/serving-the-model/": [
    {
      "q": "What does the KV cache avoid recomputing?",
      "choices": [
        "The reward",
        "Keys and values of tokens already processed",
        "The embedding table",
        "The LoRA update"
      ],
      "answer": 1
    },
    {
      "q": "What is prefill, and what is decode?",
      "choices": [
        "One token at a time for the prompt too",
        "A cache miss, then a page fault",
        "One parallel pass over the prompt, then one new token at a time",
        "Training, then inference"
      ],
      "answer": 2
    },
    {
      "q": "What limits a decode step?",
      "choices": [
        "The rank of LoRA",
        "Memory bandwidth. The arithmetic is thin",
        "Disk, because weights are reloaded",
        "The vocabulary softmax only"
      ],
      "answer": 1
    },
    {
      "q": "What is the cache-size formula counting?",
      "choices": [
        "One vector per sequence",
        "Parameters only",
        "2 × layers × KV heads × head size × tokens × bytes",
        "Activations of the forward pass"
      ],
      "answer": 2
    },
    {
      "q": "What does grouped-query attention share?",
      "choices": [
        "One key-value head across several query heads",
        "The tokenizer",
        "One query across every layer",
        "The LoRA matrices"
      ],
      "answer": 0
    },
    {
      "q": "What does PagedAttention allocate?",
      "choices": [
        "The cache in fixed blocks that return to a pool when a reply ends",
        "A page of the training set",
        "One max-length buffer per request",
        "The weights in 4-bit"
      ],
      "answer": 0
    },
    {
      "q": "In LoRA, what is frozen, and what is learned?",
      "choices": [
        "The whole network is updated",
        "Only the biases",
        "A and B are frozen. W is trained",
        "W is frozen. A and B are a low-rank correction"
      ],
      "answer": 3
    },
    {
      "q": "Why does B start at zero?",
      "choices": [
        "So QLoRA can skip the base",
        "So the rank is zero",
        "So the model begins as the base and the change grows from nothing",
        "So the adapter cannot be merged"
      ],
      "answer": 2
    },
    {
      "q": "What does QLoRA store in 4-bit NormalFloat?",
      "choices": [
        "The KV cache",
        "The optimizer state",
        "The frozen base, not the adapters",
        "The adapters"
      ],
      "answer": 2
    },
    {
      "q": "What did the QLoRA paper find mattered more than rank?",
      "choices": [
        "The batch size",
        "Which linear layers were adapted",
        "The number of KV heads",
        "The vocabulary"
      ],
      "answer": 1
    }
  ],
  "/articles/project-0h/": [
    {
      "q": "What does Project 0H treat a language model's distribution as?",
      "choices": [
        "A graph path",
        "The proposal, not a ceiling that forces invention",
        "A rule",
        "Proof that an answer is true"
      ],
      "answer": 1
    },
    {
      "q": "Who does the ceiling people describe belong to?",
      "choices": [
        "A system that is allowed to refuse",
        "A grounded term",
        "A second reader",
        "An unchecked sample"
      ],
      "answer": 3
    },
    {
      "q": "What is zero hallucination on this page?",
      "choices": [
        "A human-level system whose answers add no fact",
        "A model that never says \"I\"",
        "A model with likelihood 1",
        "A model that has no distribution"
      ],
      "answer": 0
    },
    {
      "q": "What happens when a term has no binding in the ontology?",
      "choices": [
        "The model invents a definition",
        "The gap is the output",
        "The ranker chooses a nearby word",
        "The sentence is finished anyway"
      ],
      "answer": 1
    },
    {
      "q": "What does a claim need from the graph?",
      "choices": [
        "A higher temperature",
        "A second sample",
        "An embedding similarity only",
        "A path. With no path, the answer stays empty"
      ],
      "answer": 3
    },
    {
      "q": "What do embeddings, classification, and ranking work on?",
      "choices": [
        "Candidates the earlier layers left standing",
        "The weights themselves",
        "The raw distribution, before any rule",
        "The user's tone"
      ],
      "answer": 0
    },
    {
      "q": "What does Circe score without?",
      "choices": [
        "The model's own hidden states",
        "A generated reply",
        "Any benchmark",
        "A reference answer, and without sampling the response again"
      ],
      "answer": 3
    },
    {
      "q": "What did the weight edit on Qwen change, and what did it not do on Gemma?",
      "choices": [
        "It added a new dataset",
        "It rewrote most of the weights",
        "It trained both models on MATH-500",
        "It removed a loop hiding an ability Qwen already had. It did not add an ability Gemma lacked"
      ],
      "answer": 3
    },
    {
      "q": "Who checks the proposal last?",
      "choices": [
        "Another agent, who did not write the draft",
        "The user, inside the forward pass",
        "The same sample, read twice",
        "The likelihood alone"
      ],
      "answer": 0
    },
    {
      "q": "What is the honest output for \"I am aware\" until there is a test?",
      "choices": [
        "A citation the model writes in the same step",
        "Yes",
        "The gap",
        "No, with a probability"
      ],
      "answer": 2
    }
  ],
  "/articles/the-experience-engineer/": [
    {
      "q": "What is an Experience Engineer?",
      "choices": [
        "A software engineer who builds with an AI assistant. The output is the user experience",
        "A marketer who checks no claims",
        "A designer who does not write code",
        "A platform that rents identity"
      ],
      "answer": 0
    },
    {
      "q": "How is the role split?",
      "choices": [
        "About 80% UX and 20% engineering",
        "About 80% engineering and 20% UX",
        "Entirely the assistant",
        "Half of each"
      ],
      "answer": 1
    },
    {
      "q": "When does the assistant work, and what does it draft?",
      "choices": [
        "After the user arrives, the promises",
        "At runtime, every decision",
        "At build time, the surface",
        "Never. The engineer drafts the surface"
      ],
      "answer": 2
    },
    {
      "q": "What does the engineer keep?",
      "choices": [
        "The token meter",
        "Governance, infrastructure, and the experience",
        "The platform logo",
        "Only the visual design"
      ],
      "answer": 1
    },
    {
      "q": "What is intent?",
      "choices": [
        "The first draft the assistant wrote",
        "The marketing line",
        "What a person is trying to do, and what the product agreed to do back",
        "The platform default"
      ],
      "answer": 2
    },
    {
      "q": "What can the assistant not tell?",
      "choices": [
        "Which sentence was the product",
        "How to draw a button",
        "How to generate another screen",
        "How to rewrite a headline"
      ],
      "answer": 0
    },
    {
      "q": "Which of these cannot be vibecoded?",
      "choices": [
        "A landing-page line",
        "A second draft of the copy",
        "A first sketch of a screen",
        "A payment that happens once, the right session, an account someone can leave, a stream that keeps the write"
      ],
      "answer": 3
    },
    {
      "q": "What may a superplatform rent, and what stays with the product?",
      "choices": [
        "The judgment. The stream",
        "The experience. The payment path",
        "The promises. The logo",
        "The machinery. Whether it is telling the truth here"
      ],
      "answer": 3
    },
    {
      "q": "What cannot be copied off a public product or exported with a personal agent?",
      "choices": [
        "Trust",
        "The prompts",
        "The interface",
        "The button"
      ],
      "answer": 0
    },
    {
      "q": "Where do tokens belong?",
      "choices": [
        "On every click",
        "At runtime, so the product can keep deciding",
        "In the platform meter",
        "At build time. Runtime should already be code, a query, a cache, or a fixed step"
      ],
      "answer": 3
    }
  ]
};
